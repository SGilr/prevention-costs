// Schemas for the system view (phase 2): src/data/agencies.json and src/data/decision-points.json.
// Both are organising layers drawn over the ledger. Neither holds a figure. Stage ids and
// intervention ids are checked against ledger.json by the loader and by npm run validate.
import { z } from 'zod';

const text = z.string().trim().min(1);
export const DRAFT_STATUSES = ['draft, to verify', 'verified'] as const;

export const agenciesSchema = z
  .object({
    about: text,
    started: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    rows: z
      .array(z.object({ stage: text, agencies: z.array(text).min(1), status: z.enum(DRAFT_STATUSES) }).strict())
      .min(1),
  })
  .strict();

export const decisionPointsSchema = z
  .object({
    about: text,
    started: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    points: z
      .array(
        z
          .object({
            id: z.string().regex(/^d\d{2}$/, 'id must look like d01'),
            name: text,
            // One stage id, or two for a point that sits between stages or spans them.
            stage: z.array(text).min(1).max(2),
            agency: text,
            description: text,
            linked_interventions: z.array(z.string().regex(/^I\d{2}$/)),
            // Where an intervention plainly acts at the point but sits at another lifecourse
            // stage in the ledger, say so here rather than silently.
            link_notes: z.array(text).optional(),
            links: z.array(z.object({ label: text, url: z.string().url() }).strict()).optional(),
            status: z.enum(DRAFT_STATUSES),
          })
          .strict(),
      )
      .min(1),
  })
  .strict();

export type Agencies = z.infer<typeof agenciesSchema>;
export type DecisionPoint = z.infer<typeof decisionPointsSchema>['points'][number];
