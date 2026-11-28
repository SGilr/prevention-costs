// npm run validate: checks src/data/ledger.json against the schema, confirms the calculator
// can read its parameters from the ledger, and reproduces the calculator checks agreed on
// 25 September 2026. Runs before every build; any failure stops the build.
import { readFileSync, existsSync } from 'node:fs';
import { ledgerSchema } from '../src/lib/schema';
import { calcParams } from '../src/lib/params';
import { rebaseSchema } from '../src/lib/rebase-schema';
import { citationCff, zenodoJson } from '../src/lib/citation';
import { agenciesSchema, decisionPointsSchema } from '../src/lib/system-schema';
import { SITE, PAPER } from '../src/site-config';

const fail = (msg: string) => {
  console.error(`\n✗ ${msg}\n`);
  process.exit(1);
};

const raw = JSON.parse(readFileSync('src/data/ledger.json', 'utf8'));
// Duplicate ids are checked on the raw file as well, because zod skips cross-row checks
// once any field error is found.
const rawIds: string[] = (raw.rows ?? []).map((r: { id: string }) => r.id);
const dups = rawIds.filter((id, i) => rawIds.indexOf(id) !== i);
const parsed = ledgerSchema.safeParse(raw);
if (!parsed.success || dups.length) {
  console.error('ledger.json failed validation:');
  for (const id of new Set(dups)) console.error(`  rows: duplicate id ${id}`);
  const issues = parsed.success ? [] : parsed.error.issues.filter((i) => !i.message.startsWith('duplicate id'));
  for (const i of issues) console.error(`  ${i.path.join('.')}: ${i.message}`);
  fail(`${issues.length + new Set(dups).size} schema error(s)`);
}
const d = parsed.data!;

const count = (k: string) => d.rows.filter((r) => r.kind === k).length;
console.log(
  `✓ ledger.json: ${d.rows.length} entries (${count('Harm cost')} harm costs, ${count('Intervention')} interventions, ` +
    `${count('Valuation parameter')} valuation parameters, ${count('Forecast')} forecasts)`,
);

let p;
try {
  p = calcParams(d);
} catch (e) {
  fail((e as Error).message);
}
console.log(`✓ calculator parameters read from P01, P03 and H08`);

// Calculator checks from the brief. Arithmetic mirrors src/scripts/calculator.ts.
const unitReturn = (id: string, n: number) => {
  const c = d.rows.find((r) => r.id === id)?.calc;
  if (!c || c.kind !== 'unit') fail(`${id} has no unit calc block`);
  const cost = n * (c as { unit_cost: number }).unit_cost;
  return { cost, lo: cost * c!.low, hi: cost * c!.high };
};
const checks: [string, number, number][] = [];
const pp = unitReturn('I07', 100);
checks.push(['Parenting programmes, 100 participants: cost', Math.round(pp.cost), 117700]);
checks.push(['Parenting programmes, 100 participants: return low', Math.round(pp.lo), 329560]);
checks.push(['Parenting programmes, 100 participants: return high', Math.round(pp.hi), 717970]);
checks.push(['Liaison and Diversion, 100 referrals: return', Math.round(unitReturn('I26', 100).lo), 93300]);
checks.push(['ACE scenario at 10%: DALYs averted', Math.round((p!.aceDalys * 10) / 100), 185870]);
for (const [label, got, want] of checks) {
  if (got !== want) fail(`${label}: got ${got}, expected ${want}`);
  console.log(`✓ ${label} = ${got.toLocaleString('en-GB')}`);
}

// Beneficiaries marked to_source (source read or awaiting reading, no beneficiary named) must each
// be listed in src/data/gaps.md, so the marker never sits in the data unexplained.
const toSource = d.rows.filter((r) => r.beneficiary === 'to_source').map((r) => r.id);
if (toSource.length) {
  if (!existsSync('src/data/gaps.md')) fail('src/data/gaps.md is missing but entries are marked to_source');
  const gaps = readFileSync('src/data/gaps.md', 'utf8');
  for (const id of toSource) if (!gaps.includes(id)) fail(`${id} is marked to_source but is not listed in src/data/gaps.md`);
  console.log(`✓ to_source beneficiaries listed in gaps.md: ${toSource.join(', ')}`);
}

if (existsSync('src/data/rebase.json')) {
  const rb = rebaseSchema.safeParse(JSON.parse(readFileSync('src/data/rebase.json', 'utf8')));
  if (!rb.success) {
    for (const i of rb.error.issues) console.error(`  rebase.json ${i.path.join('.')}: ${i.message}`);
    fail('rebase.json failed validation');
  }
  const ids = new Set(d.rows.map((r) => r.id));
  for (const e of rb.data!.entries) if (!ids.has(e.id)) fail(`rebase.json refers to missing id ${e.id}`);
  console.log(`✓ rebase.json: ${rb.data!.entries.length} entries, status "${rb.data!.status}"`);
}

// System view (phase 2): the agency layer is a draft organising layer; every stage must be known.
{
  const ag = agenciesSchema.safeParse(JSON.parse(readFileSync('src/data/agencies.json', 'utf8')));
  if (!ag.success) {
    for (const i of ag.error.issues) console.error(`  agencies.json ${i.path.join('.')}: ${i.message}`);
    fail('agencies.json failed validation');
  }
  const stageIds = new Set(d.stages.map((s) => s[0]));
  for (const r of ag.data!.rows) if (!stageIds.has(r.stage)) fail(`agencies.json refers to unknown stage ${r.stage}`);
  const drafts = ag.data!.rows.filter((r) => r.status !== 'verified').length;
  console.log(`✓ agencies.json: ${ag.data!.rows.length} stage rows, ${drafts} marked draft`);

  const dp = decisionPointsSchema.safeParse(JSON.parse(readFileSync('src/data/decision-points.json', 'utf8')));
  if (!dp.success) {
    for (const i of dp.error.issues) console.error(`  decision-points.json ${i.path.join('.')}: ${i.message}`);
    fail('decision-points.json failed validation');
  }
  const gaps = existsSync('src/data/gaps.md') ? readFileSync('src/data/gaps.md', 'utf8') : '';
  for (const p of dp.data!.points) {
    for (const s of p.stage) if (!stageIds.has(s)) fail(`decision-points.json: ${p.id} has unknown stage ${s}`);
    for (const i of p.linked_interventions) {
      const r = d.rows.find((x) => x.id === i);
      if (!r || r.kind !== 'Intervention') fail(`decision-points.json: ${p.id} links ${i}, which is not an intervention`);
    }
    // An empty list is a recorded gap, never a silent one.
    if (p.linked_interventions.length === 0 && !gaps.includes(p.id)) fail(`decision-points.json: ${p.id} links no intervention but is not listed in src/data/gaps.md`);
  }
  const linked = dp.data!.points.filter((p) => p.linked_interventions.length).length;
  console.log(`✓ decision-points.json: ${dp.data!.points.length} points, ${linked} with linked interventions`);
}

// Paper and dataset metadata (site-config.ts). Nothing is invented: a DOI is either null or a
// Zenodo DOI, a date is ISO, a URL is https.
{
  const DOI = /^10\.5281\/zenodo\.\d+$/;
  const check = (label: string, v: string | null, re: RegExp) => { if (v !== null && !re.test(v)) fail(`${label} "${v}" does not match ${re}`); };
  check('SITE.datasetDoi', SITE.datasetDoi, DOI);
  check('PAPER.conceptDoi', PAPER.conceptDoi, DOI);
  check('PAPER.editionDoi', PAPER.editionDoi, DOI);
  check('PAPER.orcid', PAPER.orcid, /^\d{4}-\d{4}-\d{4}-\d{3}[\dX]$/);
  check('PAPER.published', PAPER.published, /^\d{4}-\d{2}-\d{2}$/);
  check('PAPER.url', PAPER.url, /^https:\/\//);
  check('PAPER.citesLedgerVersion', PAPER.citesLedgerVersion, /^\d+\.\d+\.\d+$/);
  if (PAPER.editionDoi && !PAPER.conceptDoi) fail('PAPER.editionDoi is set without PAPER.conceptDoi');
  if (!PAPER.title.trim() || !PAPER.publisher.trim()) fail('PAPER.title and PAPER.publisher must be set');
  const set = (['conceptDoi', 'editionDoi', 'edition', 'published', 'url', 'citesLedgerVersion'] as const).filter((k) => PAPER[k] !== null);
  console.log(`✓ paper metadata: ${set.length ? set.join(', ') + ' set' : 'no DOI yet, placeholder shown'}${SITE.datasetDoi ? '; dataset DOI set' : '; no dataset DOI yet'}`);
}

if (!existsSync('CITATION.cff') || readFileSync('CITATION.cff', 'utf8') !== citationCff())
  fail('CITATION.cff in the repository root is missing or out of date: run npm run citation');
if (!existsSync('.zenodo.json') || readFileSync('.zenodo.json', 'utf8') !== zenodoJson())
  fail('.zenodo.json in the repository root is missing or out of date: run npm run citation');
console.log('✓ CITATION.cff and .zenodo.json match src/lib/citation.ts');

// Version, title and creator must agree across package.json, site-config.ts, CITATION.cff and
// .zenodo.json, read back from the files on disk rather than from the generator.
{
  const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
  const cff = readFileSync('CITATION.cff', 'utf8');
  const zen = JSON.parse(readFileSync('.zenodo.json', 'utf8'));
  const cffField = (k: string) => (cff.match(new RegExp(`^\\s*(?:- )?${k}: "?([^"\\n]+)"?$`, 'm')) ?? [])[1];
  const where = { 'package.json': pkg.version, 'site-config.ts': SITE.version, 'CITATION.cff': cffField('version'), '.zenodo.json': zen.version };
  for (const [f, v] of Object.entries(where)) if (v !== SITE.version) fail(`version in ${f} is ${v}, expected ${SITE.version}`);
  if (cffField('title') !== SITE.title || zen.title !== SITE.title) fail('title differs between site-config.ts, CITATION.cff and .zenodo.json');
  const creator = `${cffField('family-names')}, ${cffField('given-names')}`;
  if (zen.creators?.[0]?.name !== creator) fail(`creator differs: CITATION.cff "${creator}", .zenodo.json "${zen.creators?.[0]?.name}"`);
  if (!cff.includes(`orcid.org/${SITE.authorOrcid}`) || zen.creators?.[0]?.orcid !== SITE.authorOrcid) fail('ORCID differs between site-config.ts, CITATION.cff and .zenodo.json');
  if (zen.creators?.[0]?.name !== `${SITE.authorFamily}, ${SITE.authorGiven}`) fail('creator in .zenodo.json does not match site-config.ts');
  if (zen.upload_type !== 'dataset' || cffField('type') !== 'dataset') fail('type must be dataset in both CITATION.cff and .zenodo.json');
  if (!/^cc-by-4\.0$/i.test(zen.license) || cffField('license') !== 'CC-BY-4.0') fail('licence must be CC BY 4.0 in both CITATION.cff and .zenodo.json');
  console.log(`✓ version ${SITE.version}, title and creator agree across package.json, site-config.ts, CITATION.cff and .zenodo.json`);
}
