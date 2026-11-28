# Data gaps

Fields that the ledger cannot yet fill from a source that has been read. Each line names the entry and what is missing. Nothing here is filled with an estimate: a missing value is recorded as `null`, or as `"to_source"` where the field is text and a source still has to be read for it. Decisions on the data go through pull requests, as `UPDATING.md` describes.

Started on 28 November 2026 with the phase 1 and 2 changes (version 1.3.0).

## Beneficiaries (Who pays matrix)

Six interventions had no beneficiary recorded. Their status after phase 1:

| Entry | Status | Reason |
|---|---|---|
| I05 Family Nurse Partnership (Building Blocks trial) | No beneficiary, by design | UK trial showed no effect on its four primary outcomes, so there is no beneficiary to source. Displayed as "No benefit shown in trial". |
| I18 Multisystemic Therapy (START trial) | No beneficiary, by design | UK trial showed no significant difference in out-of-home placement and more offences in the MST arm. Displayed as "No benefit shown in trial". |
| I19 Functional Family Therapy | No beneficiary, by design | UK trial showed no difference from usual care. Displayed as "No benefit shown in trial". |
| I38 Talk of the Town | No beneficiary, by design | UK trial showed no effect on reading comprehension or oral language. Displayed as "No benefit shown in trial". I38 also has no payer recorded; the entry's note says the model is delivered by The Communication Trust in schools, but it does not say who pays. |
| I09 Parent-mediated communication therapy for autism (PACT) | `to_source` | The cited source (Byford et al. 2015, BMC Psychiatry) could not be read in the session that made this change, because the publisher's hosts were not reachable from it. The entry's own text records a higher cost from the service perspective and says cost-effectiveness was not supported; it names no beneficiary. To close: read the source and record any party it names as gaining, with the page, or confirm that it names none. |
| I37 Nuffield Early Language Intervention (NELI), Reception | `to_source` | The cited sources (West et al. 2022; Dimova et al. 2020) could not be read in the session that made this change, for the same reason. The entry's own text records effects on teacher-rated behaviour and language and a cost per pupil, and says no economic evaluation was found; it names no beneficiary in the Who pays sense. To close: read both sources and record any party named as receiving a saving or return, with the page, or confirm that none is. |
