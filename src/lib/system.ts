// Loader for the system view (phase 2): the agency layer and the decision points. Parsed once
// with their schemas and checked against the ledger, so a bad edit fails the build.
import agenciesRaw from '../data/agencies.json';
import { agenciesSchema, type Agencies } from './system-schema';
import { STAGES } from './ledger';

export const AGENCIES: Agencies = agenciesSchema.parse(agenciesRaw);
export const AGENCIES_DRAFT = AGENCIES.rows.some((r) => r.status !== 'verified');

const stageIds = new Set(STAGES.map((s) => s[0]));
for (const r of AGENCIES.rows) if (!stageIds.has(r.stage)) throw new Error(`agencies.json: unknown stage ${r.stage}`);
const seen = new Set<string>();
for (const r of AGENCIES.rows) {
  if (seen.has(r.stage)) throw new Error(`agencies.json: stage ${r.stage} appears twice`);
  seen.add(r.stage);
}
export const agenciesFor = (stage: string) => AGENCIES.rows.find((r) => r.stage === stage);
