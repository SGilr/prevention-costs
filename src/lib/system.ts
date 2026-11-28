// Loader for the system view (phase 2): the agency layer and the decision points. Parsed once
// with their schemas and checked against the ledger, so a bad edit fails the build.
import agenciesRaw from '../data/agencies.json';
import pointsRaw from '../data/decision-points.json';
import { agenciesSchema, decisionPointsSchema, type Agencies, type DecisionPoint } from './system-schema';
import { STAGES, ROWS } from './ledger';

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

export const DECISION_POINTS: DecisionPoint[] = decisionPointsSchema.parse(pointsRaw).points;
export const DECISION_POINTS_DRAFT = DECISION_POINTS.some((p) => p.status !== 'verified');
const ids = new Set<string>();
for (const p of DECISION_POINTS) {
  if (ids.has(p.id)) throw new Error(`decision-points.json: duplicate id ${p.id}`);
  ids.add(p.id);
  for (const s of p.stage) if (!stageIds.has(s)) throw new Error(`decision-points.json: ${p.id} has unknown stage ${s}`);
  for (const i of p.linked_interventions) {
    const r = ROWS.find((x) => x.id === i);
    if (!r || r.kind !== 'Intervention') throw new Error(`decision-points.json: ${p.id} links ${i}, which is not an intervention in the ledger`);
  }
}
/** Column span of a point on the map: stage indexes, first to last. */
export const pointSpan = (p: DecisionPoint) => {
  const idx = p.stage.map((s) => STAGES.findIndex((x) => x[0] === s));
  return { from: Math.min(...idx), to: Math.max(...idx) };
};
