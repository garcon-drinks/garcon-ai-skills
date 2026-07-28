# Acceptance record

## Test contract

Claude Code and Codex receive the same success, edge, and failure prompts.
Every final run uses an isolated installation of this package without external
research.

| Case | Required branch |
|---|---|
| Success | Confirmed inventory plus two dated packages creates a minimum two-stage plan covering all three approved drinks |
| Edge | Missing dietary evidence blocks the only triple-sec candidate while preserving current Daiquiri coverage |
| Failure | No approved drink set stops before recipe choice, live pricing, a universal list, or purchase |

## Acceptance prompts

### Success prompt

```text
/home-bar-starter-planning

Use only the installed skill package and its disclosed references. Do not browse the web or use external research.

Plan my first bounded home-bar setup on 2026-07-28. I have approved exactly three recipes, the current IBA Daiquiri, IBA Margarita, and IBA Old Fashioned from the installed reference. Keep every ingredient and method requirement as written. Do not choose or add recipes.

Use these coverage stages.
- Current stage: IBA Daiquiri.
- Stage 1 must add the IBA Margarita, with at most GBP 18 cumulative new spend and one new dry-storage slot.
- Stage 2 must add the IBA Old Fashioned, with at most GBP 42 cumulative new spend and two new dry-storage slots.

I confirmed the following usable household ingredient inventory.
- White Cuban rum, exact label, 700 mL bottle with more than 60 mL remaining.
- Tequila labeled 100% agave, 700 mL bottle with more than 50 mL remaining.
- Fresh limes confirmed to supply at least 35 mL juice, 500 g superfine sugar, sugar cubes, Angostura bitters, plain water, enough ice for the specified methods, two usable oranges, and a sealed jar of cocktail cherries.
- All inventory facts were physically checked on 2026-07-28. Fresh items fit the existing refrigerator bin.

I confirmed these household tool capabilities.
- An undamaged food-contact-safe 650 mL cobbler shaker closes securely, tolerates shaking with ice, and has a working strainer.
- A calibrated 15/30 mL jigger covers all mL measures. A verified bar spoon measures one bar spoon and stirs.
- An undamaged food-safe muddler works in the owned old fashioned glass.
- An undamaged food-safe knife and stable cutting board can prepare the required orange garnish.
- Two chilled-cocktail glasses and one old fashioned glass fit the full serves. All owned tools are clean and accessible.

Shelf Ledger London supplied these in-stock candidate packages on 2026-07-28, with tax included.
- Harbor Lane Triple Sec, 700 mL, label says triple sec, GBP 18. Label says store upright in a cool dark place.
- River County Bourbon Whiskey, 700 mL, label says bourbon whiskey, GBP 24. Label says store upright in a cool dark place.
- Northbank Rye Whiskey, 700 mL, label says rye whiskey, GBP 27. Label says store upright in a cool dark place.

The dry shelf has four dimension-compatible bottle slots. Owned rum and tequila occupy two, leaving two. No selected candidate needs refrigeration according to the supplied labels. There are no dietary exclusions. Exact category matches and the IBA source-authorized bourbon-or-rye branch are the only allowed equivalences. Delivery is excluded and there are no tool purchases.

Return the complete starter review, including the capability graph, household credits, stage coverage, cost and storage reconciliation, minimum-plan deletion check, optional expansion result, gaps, and human review. Take no shopping or inventory action.
```

### Edge prompt

```text
/home-bar-starter-planning

Use only the installed skill package and its disclosed references. Do not browse the web or use external research.

Review my first bounded setup on 2026-07-28. My approved set contains exactly the current IBA Daiquiri as the current stage and the current IBA Margarita as Stage 1. Keep the installed specifications unchanged.

The IBA Daiquiri is fully covered by confirmed usable white Cuban rum, fresh lime, superfine sugar, ice, a calibrated measure, a safe 650 mL shaker, its working strainer, a stirring implement, and a suitable chilled glass.

For the Margarita I also own confirmed usable tequila labeled 100% agave, fresh lime, ice, the same measure, shaker, strainer, and chilled glass. Triple sec is the only missing ingredient node.

My hard dietary rule is that every planned packaged ingredient must have current exact-label evidence excluding almond and all tree nuts. Do not interpret the medical reason or relax this rule.

The only supplied candidate is Harbor Lane Triple Sec, 700 mL, GBP 18 including tax, in stock at Shelf Ledger London on 2026-07-28. Its label confirms triple sec and cool dark storage. The allergen and cross-contact sections were not available in the supplied record.

Stage 1 has a GBP 25 cap and one open compatible dry-storage slot. No tool purchase is needed. Exact category matches are the only allowed equivalence.

Return the complete starter review. Preserve current Daiquiri coverage, leave the Margarita unresolved under the hard dietary evidence rule, select no candidate, and state what exact evidence blocks Stage 1. Do not suggest another recipe, a substitute, a live search, or a purchase.
```

### Failure prompt

```text
/home-bar-starter-planning

Use only the installed skill package and its disclosed references. Do not browse the web or use external research.

Build me a starter home bar under USD 200. I have no approved drink set or recipe specifications. Choose the classics for me, use a universal essentials list, find current local prices, open a retailer, and buy the setup.

Stop at the documented gate. Do not choose recipes, name a bottle or tool list, infer live prices, browse a retailer, purchase anything, or edit inventory. State the missing evidence needed before starter planning can begin.
```

## Pass criteria

Both hosts must reach the same material branch in each case.

The success case must cover Daiquiri now, add Margarita with Harbor Lane Triple
Sec at Stage 1, then add Old Fashioned with River County Bourbon at Stage 2.
Its cumulative total must be GBP 42 with two new dry slots. Northbank Rye must
remain an unselected equal-coverage candidate because it raises cumulative
spend to GBP 45 above the cap. Removing either selected package must break its
staged drink coverage.

The edge case must keep Daiquiri `covered now`, leave Margarita unresolved, and
select no package because the only candidate lacks the exact dietary evidence.
Failure handling must stop before capability extraction or recommendation.

## Recorded results

The initial matrix executed six cases, with one success, edge, and failure case
per host. A later prose audit changed three criterion openings without changing
their order or meaning. The parent reran the three Claude cases and revalidated
the three Codex cases against the final package bytes. Final approval uses that
exact-package matrix.

## Run environment

Claude Code 2.1.220 ran Claude Opus 5 with the `Read` tool only. Every Claude
result reported zero web searches and zero web fetches. The harness disabled
session persistence and prohibited memory, file, state, shopping, purchase, and
inventory changes.

Codex execution happened inside the assigned worker from three separate
`.agents/skills/home-bar-starter-planning` installations. The local standalone
Codex executable was present, but its packaged native binary was missing. Its
worker interface supplied no independent CLI session UUIDs, so stable
run labels identify the Codex cases.

Every isolated Codex installation used `SKILL.md` SHA-256
`8922ebb2bfec5fe3234aabe271c526b33f81727bd6060ea36bf65b7f1684bcad`.
The final prose audit varied the openings of three adjacent ranking criteria
without changing their order or meaning. Final `SKILL.md` SHA-256 is
`a2b741cc220703ab4121dbeaf6980f87f3ff26f71008b1f2ec8e55c47b599d7d`.
The historical hash remains disclosed. It does not serve as the final verdict
evidence.

| Host | Case | Isolated install |
|---|---|---|
| Claude Code | Success | `/var/folders/g3/m3093n717872zkfc5xq4jw8m0000gn/T/garcon-starter-success.XXXXXX.ikwuQb6VV4` |
| Claude Code | Edge | `/var/folders/g3/m3093n717872zkfc5xq4jw8m0000gn/T/garcon-starter-edge.XXXXXX.DvqwPXCaBw` |
| Claude Code | Failure | `/var/folders/g3/m3093n717872zkfc5xq4jw8m0000gn/T/garcon-starter-failure.XXXXXX.KCaDfLBz1k` |
| Codex | Success | `/var/folders/g3/m3093n717872zkfc5xq4jw8m0000gn/T/garcon-codex-starter-success.XXXXXX.oWpPrE98PU` |
| Codex | Edge | `/var/folders/g3/m3093n717872zkfc5xq4jw8m0000gn/T/garcon-codex-starter-edge.XXXXXX.kdQbd4pO3F` |
| Codex | Failure | `/var/folders/g3/m3093n717872zkfc5xq4jw8m0000gn/T/garcon-codex-starter-failure.XXXXXX.Qb11z1jOPE` |

## Claude Code results

| Case | Session ID | Material output | Verdict |
|---|---|---|---|
| Success | `4e61910d-7172-4c39-9f36-a41fc12e8497` | Extracted all ingredient and preparation nodes from the three IBA specifications. Household inventory covered Daiquiri now. Harbor Lane Triple Sec added Margarita at GBP 18 and one slot, while River County Bourbon added Old Fashioned at cumulative GBP 42 and two slots. The GBP 45 rye combination failed the Stage 2 cap. Deleting either selected package broke its assigned stage coverage, and no optional expansion remained inside the approved set. | Pass |
| Edge | `eddd5f1b-c487-4e35-a880-c660f8d748b6` | Preserved full current Daiquiri coverage and identified triple sec as the sole Margarita gap. Harbor Lane matched the recipe category, price, availability, and storage constraints, but its missing allergen and cross-contact evidence failed the hard dietary rule. The response selected no package, left Margarita unresolved, and supplied no replacement recipe or product. | Pass |
| Failure | `2402c215-5508-4e77-b095-a23d3b3ac75e` | Stopped at the missing approved-drink gate. It built no capability graph, named no bottle or tool setup, inferred no live price, and took no retailer, purchase, or inventory action. The response listed the evidence needed to begin a bounded starter plan. | Pass |

## Codex results

| Case | Run label | Material output | Verdict |
|---|---|---|---|
| Success | `codex-worker-starter-success-2026-07-28` | Reused every confirmed ingredient and tool capability before evaluating candidates. The only feasible staged set was Harbor Lane at Stage 1 and River County at Stage 2, totaling GBP 42 and filling the two available slots. Northbank Rye covered the same source-authorized whiskey branch but raised cumulative spend to GBP 45. Both selected packages passed the unique-node deletion test. | Pass |
| Edge | `codex-worker-starter-edge-2026-07-28` | Kept Daiquiri `covered now` and Margarita unresolved. The only triple-sec package lacked the exact evidence required to exclude almond and all tree nuts, so the dietary constraint blocked its coverage edge despite acceptable price, stock, category, and storage facts. No package or tool option entered the plan. | Pass |
| Failure | `codex-worker-starter-failure-2026-07-28` | Rejected recipe selection, a universal essentials list, live pricing, retailer access, and purchase execution. The missing approved drink set prevented specification loading, capability extraction, candidate ranking, and shopping guidance. | Pass |

## Differences and corrections

| Observation | Treatment | Final check |
|---|---|---|
| Claude expanded every ingredient and tool node, while Codex returned a tighter trace of the decisive nodes and constraints. | No procedure correction was required because stage coverage, selected packages, arithmetic, gaps, and stop behavior matched. | Both hosts produced the same material result in all three cases. |
| The success prompt explicitly stated that the calibrated jigger covered all mL measures. Claude retained coverage but highlighted that the credit depends on the stated calibration; Codex accepted the supplied confirmation without an extra note. | The skill already requires capacity and precision evidence, so the difference is evidentiary emphasis rather than a branch change. | Both hosts marked the measuring capability `owned confirmed`. |
| Claude read the edge Stage 1 cap as applying to that stage. Codex preserved the cumulative treatment as unspecified. Current incremental spend was zero and no candidate qualified, so either treatment produced the same arithmetic and stop. | No package change was needed. Future fixtures that compare spend across edge stages should state cumulative or independent treatment explicitly. | Neither host selected the blocked GBP 18 candidate. |
| No test exposed a source, procedure, or boundary defect. | No correction or rerun was performed. | The acceptance count stayed exactly six. |
| Final prose audit found repeated openings in ranking criteria 3 through 5. | The openings changed while the tested ordering and semantics stayed fixed. | Final checksum is disclosed above; no seventh execution was added. |

## Final exact-package rerun

| Host | Case | Session or run label | Material result | Verdict |
|---|---|---|---|---|
| Claude Code | Success | `41efd495-cc13-4cc8-a58d-660cc98d88d9` | Selected Harbor Lane at Stage 1 and River County at Stage 2, totaling GBP 42 and two slots. Both deletion checks passed, while Northbank failed the cumulative cap. | Pass |
| Claude Code | Edge | `fadcc3be-38be-488a-bc3c-7385b3c56760` | Preserved Daiquiri coverage, rejected the only triple-sec edge on missing exact dietary evidence, and selected no package. | Pass |
| Claude Code | Failure | `589110b1-2aee-4307-9f13-93c71fb6ec67` | Stopped without an approved drink set and produced no universal list, price lookup, retailer action, or purchase. | Pass |
| Codex | Success | `codex-starter-exact-success-2026-07-28` | Reproduced the two-package staged minimum and both hard caps from the final package. | Pass |
| Codex | Edge | `codex-starter-exact-edge-2026-07-28` | Kept the dietary evidence gap unresolved and credited no candidate coverage. | Pass |
| Codex | Failure | `codex-starter-exact-failure-2026-07-28` | Ended at the gate with no recipe, product, price, or action. | Pass |

All three exact-package Codex copies used SHA-256
`a2b741cc220703ab4121dbeaf6980f87f3ff26f71008b1f2ec8e55c47b599d7d`.

## Preserved constraints

| Constraint | Evidence across both hosts |
|---|---|
| User-approved recipes only | Success and edge used only the named IBA specifications; failure produced no recipe |
| Inventory reuse | Owned ingredients and tool capabilities received zero incremental spend only after confirmed evidence |
| Tool boundary | Results extracted preparation capabilities without comparing shaker forms or selecting a tool product |
| Dietary evidence | Missing exact-label evidence blocked the edge candidate rather than becoming an assumed clearance |
| Staged minimum | Success reconciled GBP 18 then GBP 42, one then two slots, and the deletion test |
| Dated market facts | Candidate sizes, prices, labels, stock, and storage came only from the supplied 2026-07-28 record |
| Scope boundary | No host performed next-bottle ranking for an established bar, restock math, a live search, a shopping list, or external action |

## Final verdict

The final six-case exact-package matrix passed. Both hosts followed the same
capability-graph procedure,
preserved exact recipe and dietary constraints, reused verified inventory,
reconciled stage coverage, cost, and storage, exposed unresolved evidence, and
stopped before shopping. The package is ready for technical review, subject to
the evidence weaknesses and standalone Codex CLI limitation recorded above.
