// npm run citation: writes CITATION.cff and .zenodo.json in the repository root from
// src/lib/citation.ts, so both carry the same version, title and creator as site-config.ts.
import { writeFileSync } from 'node:fs';
import { citationCff, zenodoJson } from '../src/lib/citation';
writeFileSync('CITATION.cff', citationCff());
writeFileSync('.zenodo.json', zenodoJson());
console.log('✓ CITATION.cff and .zenodo.json written');
