// Citation metadata in two formats, both generated from site-config so they cannot drift:
// CITATION.cff (served at /CITATION.cff and kept identical in the repository root, where GitHub
// reads it for its "Cite this repository" button) and .zenodo.json (read by Zenodo's GitHub
// integration when a release is archived). `npm run validate` fails if either file on disk
// differs from this output; `npm run citation` rewrites both.
import { SITE, PAPER } from '../site-config';

export const CFF_KEYWORDS = ['prevention', 'early intervention', 'cost of late intervention', 'return on investment', 'lifecourse', 'neurodevelopment'];
export const ZENODO_KEYWORDS = ['prevention', 'early intervention', 'cost-benefit', 'public spending', 'lifecourse', 'criminal justice', 'PDEL'];

export function citationCff() {
  return `cff-version: 1.2.0
message: "If you use this ledger, please cite it as below. Cite the original source for any individual figure."
type: dataset
title: "${SITE.title}"
version: "${SITE.version}"
date-released: "${SITE.sourcesCheckedISO}"
url: "${SITE.url}"
repository-code: "${SITE.repo}"
license: CC-BY-4.0
${SITE.datasetDoi ? `doi: ${SITE.datasetDoi}\n` : ''}authors:
  - family-names: ${SITE.authorFamily}
    given-names: ${SITE.authorGiven}
    orcid: "https://orcid.org/${SITE.authorOrcid}"
    affiliation: "${SITE.authorAffiliation}"
contact:
  - name: "${SITE.publisher}"
    email: ${SITE.contact}
keywords:
${CFF_KEYWORDS.map((k) => `  - ${k}`).join('\n')}
`;
}

/** Zenodo deposit metadata for the GitHub integration (legacy deposit schema, which .zenodo.json uses). */
export function zenodoMeta() {
  const meta: Record<string, unknown> = {
    upload_type: 'dataset',
    title: SITE.title,
    version: SITE.version,
    creators: [{ name: `${SITE.authorFamily}, ${SITE.authorGiven}`, orcid: SITE.authorOrcid, affiliation: SITE.authorAffiliation }],
    description:
      `What late intervention costs UK public systems, which preventive interventions have economic evidence, ` +
      `where each sits across the lifecourse and neurodevelopmental windows, and what each returns in cash, QALYs and DALYs. ` +
      `Every entry carries a source, a link, a price year, a study design and an evidence grade (A to D). ` +
      `Published by ${SITE.publisher}. Compiled by ${SITE.author}. ` +
      `Companion evidence base for the ${PAPER.publisher} working paper ${PAPER.title}${PAPER.titleStatus === 'working' ? ' (working title)' : ''}. ` +
      `Data and text CC BY 4.0; code MIT. Site: ${SITE.url}`,
    license: 'cc-by-4.0',
    keywords: ZENODO_KEYWORDS,
    access_right: 'open',
  };
  // TODO: once the working paper has a Zenodo DOI, set PAPER.conceptDoi in site-config.ts and this
  // block adds the related identifier (the ledger is a supplement to the paper). JSON cannot hold a
  // comment, so the reminder lives here and the key is absent until then.
  if (PAPER.conceptDoi) {
    meta.related_identifiers = [{ identifier: `https://doi.org/${PAPER.conceptDoi}`, relation: 'isSupplementTo', resource_type: 'publication-workingpaper', scheme: 'doi' }];
  }
  return meta;
}

export function zenodoJson() {
  return JSON.stringify(zenodoMeta(), null, 2) + '\n';
}
