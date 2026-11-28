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

## Comparability fields (basis, perspective, horizon, price year)

Added in phase 1 (L7) to the 75 harm-cost and intervention entries, read from each entry's own text only: the measure field for basis; the words service, public sector, societal or a plain equivalent (state, public finances, Exchequer, public-sector, cost to society, economic and social cost) for perspective; the entry's stated horizon; and the year field for price year, taking the 21 price years confirmed against their sources in `rebase.json` and otherwise only a single stated year or financial year. Everything else is `null`. Valuation parameters and forecasts carry `null` in all four fields; they are outside the scope of this change. The evidence grade is the existing `grade` field.

### Basis: 52 populated, 23 null

| Entry | Why null |
|---|---|
| H02 | measure is a share of spend |
| H04 | measure names no unit (value is per child) |
| H07 | measure names no unit (value is per child and per cohort) |
| H10 | measure names no unit (value is per person) |
| H11 | measure names no unit |
| H12 | measure names no unit (value is per child and per cohort) |
| H13 | measure names no unit |
| H20 | measure mixes lifetime and annual bases |
| H21 | measure names no unit |
| H24 | measure names no unit (value is a year) |
| H28 | measure names no unit |
| H29 | measure names no unit |
| H31 | per place, not in the basis list |
| H33 | probability, not in the basis list |
| H34 | outcome rates against peers, not in the basis list |
| H35 | measure names no unit (value is a year) |
| H36 | measure names no unit |
| I03 | cost per quitter, an outcome achieved, not in the basis list |
| I09 | measure names no unit (value is per child) |
| I22 | case saving, not in the basis list |
| I26 | per referral, not in the basis list |
| I31 | cost against saving, no unit named |
| I35 | cost per year of good health, not in the basis list |

### Perspective: 18 populated, 57 null

| Entry | Why null |
|---|---|
| H02 | single sector (local authority spend) |
| H03 | not stated (a public-sector component is given within a wider total) |
| H04 | single sector (health care) |
| H05 | not applicable (prevalence) |
| H08 | not stated |
| H09 | not applicable (prevalence) |
| H11 | mixed (employment and health service costs) |
| H13 | not stated |
| H14 | not stated |
| H15 | not stated |
| H16 | not applicable (prevalence) |
| H17 | not applicable (prevalence) |
| H18 | wording "to the economy", not one of the three |
| H19 | single sector (local authority spend) |
| H20 | mixed (state per person; cumulative figure unstated) |
| H22 | wording "external cost", not one of the three |
| H25 | mixed (state and wider society within a larger total) |
| H26 | not stated |
| H27 | single sector (council spend) |
| H30 | not stated |
| H31 | single sector (prison place cost) |
| H32 | not applicable (count) |
| H33 | not applicable (probability) |
| H34 | not applicable (outcome rates) |
| H37 | not applicable (prevalence) |
| I01 | not stated |
| I02 | not stated |
| I03 | not stated |
| I04 | not stated |
| I05 | not stated |
| I06 | not stated |
| I08 | stated as "Total (Exchequer ≈0.89)", mixed |
| I12 | not stated (effect size and unit cost only) |
| I13 | not applicable (effect size only) |
| I14 | not stated (effect size and unit cost only) |
| I15 | not stated (effect size and unit cost only) |
| I16 | not stated (effect size and unit cost only) |
| I17 | not stated (effect size and unit cost only) |
| I18 | not stated |
| I19 | not applicable (effect only) |
| I20 | not applicable (count only) |
| I21 | not applicable (effect only) |
| I22 | not stated |
| I24 | not stated |
| I25 | not stated |
| I26 | stated as "Criminal justice", single sector |
| I27 | stated as "Public sector and society", mixed |
| I29 | not applicable (effect only) |
| I30 | stated as "Public services and wellbeing", mixed |
| I31 | not stated (saving is in mental health service use) |
| I32 | stated as "Local authority", single sector |
| I33 | not applicable (effect only) |
| I34 | stated as "Public sector and economy", mixed |
| I35 | not stated |
| I36 | not stated |
| I37 | not stated (effect size and unit cost only) |
| I38 | not stated (effect size and unit cost only) |

### Horizon: 50 populated, 25 null

| Entry | Why null |
|---|---|
| H05 | not applicable (prevalence) |
| H09 | not applicable (prevalence) |
| H16 | not applicable (prevalence) |
| H17 | not applicable (prevalence) |
| H28 | not a simple annual figure: quality-of-life and output costs cover three years |
| H29 | not stated |
| H34 | not applicable (outcome rates) |
| H37 | not applicable (prevalence) |
| I05 | not stated |
| I06 | not stated |
| I12 | not stated |
| I13 | not stated |
| I14 | not stated |
| I15 | not stated |
| I16 | not stated |
| I17 | not stated |
| I18 | not stated for the placement outcome |
| I21 | not stated |
| I22 | not stated |
| I25 | not stated |
| I26 | stated as "Per referral", not a time horizon |
| I29 | not stated |
| I33 | not stated |
| I35 | not stated |
| I38 | not stated |

### Price year: 35 populated, 40 null

| Entry | Why null |
|---|---|
| H03 | "2014 report" is the publication date |
| H05 | no £ amount (prevalence) |
| H09 | no £ amount (prevalence) |
| H13 | not stated |
| H14 | approximate (≈2011) |
| H15 | approximate (≈2016) |
| H16 | no £ amount |
| H17 | no £ amount |
| H18 | price bases mixed in the source |
| H22 | not stated |
| H23 | not stated |
| H28 | price bases mixed in the source |
| H32 | no £ amount (count) |
| H33 | no £ amount (percentage) |
| H34 | no £ amount (percentages) |
| H35 | not stated in the source |
| H37 | no £ amount (prevalence) |
| I01 | not stated |
| I03 | not stated |
| I06 | not stated |
| I12 | not stated |
| I13 | no £ amount |
| I14 | range (2001–04) |
| I15 | not stated |
| I16 | not stated |
| I17 | not stated |
| I19 | no £ amount |
| I21 | no £ amount |
| I22 | not stated |
| I24 | not stated |
| I25 | approximate (≈2007–09) |
| I26 | not stated |
| I29 | no £ amount (year field is the evaluation period) |
| I31 | not stated |
| I32 | not stated |
| I33 | no £ amount (year field is the study period) |
| I34 | various |
| I36 | not stated |
| I37 | not stated |
| I38 | not stated |

Suggested follow-up: "per place" (H31), "per referral" (I26), "cost per outcome achieved" (I03, I06-type measures) and "cost per year of good health" (I35) recur in the measures and could be added to the basis list if wanted. H18 ("to the economy") and H22 ("external cost") use perspective wordings outside the three agreed values.

## Decision points with no linked intervention

`decision-points.json` links only interventions whose ledger entries plainly act at the decision. Four of the six points link none:

| Point | Why empty |
|---|---|
| d01 School exclusion | No ledger entry acts at the exclusion decision itself. H12 (permanent exclusion) is a harm cost, and the school-based interventions (I10, I11, I12, I38) are universal programmes, not actions at the point of exclusion. |
| d02 Prevent referral | No ledger entry concerns Prevent or Channel. |
| d05 Jobcentre response to a missed appointment | No ledger entry acts at a work coach's response. I31 (IPS employment support) is a health-led service, not a Jobcentre decision. |
| d06 Probation recall decision | No ledger entry acts at the recall decision. I22 (brain injury linkworkers) concerns rehabilitation rather than prison, not recall. |

d03 Police custody booking-in links I26 (Liaison and Diversion), which sits at the adulthood stage in the ledger while the marker spans adolescence and young adulthood; the panel says so. d04 Out of court decision links I17 (Formal pre-court diversion).

## Workbook drift

`public/downloads/prevention-returns-ledger.xlsx` was not changed in version 1.3.0. It therefore lacks the four comparability fields (`basis`, `perspective`, `horizon`, `price_year`) on the Ledger sheet and shows a blank beneficiary for I09 and I37 where `ledger.json` now holds `to_source`. The JSON and CSV downloads carry everything. To close: regenerate the workbook's Ledger sheet from `ledger.csv` and add the gaps above to its Known gaps sheet.
