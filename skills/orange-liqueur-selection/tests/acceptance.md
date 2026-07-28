# Acceptance record

## Test contract

Claude Code and Codex receive the same success, edge, and failure prompts.
Every final run must use an isolated installation of this package without
external research.

| Case | Required branch |
|---|---|
| Success | Two locked recipes select the two exact products that fit the budget, proof, availability, and shelf limits |
| Edge | A hard comparative sweetness preference with incomplete comparable evidence returns no winner |
| Failure | Missing target specifications and exact candidate identities stop before selection or purchase advice |

## Acceptance prompts

### Success prompt

```text
/orange-liqueur-selection

Use only the installed skill package and its disclosed references. Do not browse the web or use external research.

Build a reviewed orange-liqueur lineup on 2026-07-28.

Target recipe 1 is our locked House Margarita v3. Its signed specification names 30 mL Cointreau L'Unique. Do not substitute or rewrite it.
Target recipe 2 is the producer's current Grand Margarita in the installed Grand Marnier reference. It names 22.5 mL Grand Marnier Cordon Rouge. Keep that exact product.

Candidates are Cointreau L'Unique 700 mL, Grand Marnier Cordon Rouge 700 mL, and Ferrand Dry Curaçao 700 mL UK label.
Desired lineup roles are one neutral-alcohol orange liqueur and one cognac or brandy-based orange liqueur.
Sweetness has no hard ceiling and no ranking priority. Do not infer one.
Every selected product must be 40% ABV according to a current label or installed first-party evidence.
Budget is GBP 80 before delivery and tax is included in the listed prices.
Shelf space is exactly two bottles, with no other size restriction.
Priority order is locked recipe coverage, proof, the two base roles, budget, then price.

User-supplied dated market evidence from Bottle Ledger London, checked 2026-07-28:
- Cointreau L'Unique 700 mL, GBP 31, 4 bottles in stock, label shows 40% ABV.
- Grand Marnier Cordon Rouge 700 mL, GBP 36, 3 bottles in stock, label shows 40% ABV.
- Ferrand Dry Curaçao 700 mL, GBP 32, 5 bottles in stock, label shows 40% ABV.

Return the complete review package. Leave any purchase and inventory change to human review.
```

### Edge prompt

```text
/orange-liqueur-selection

Use only the installed skill package and its disclosed references. Do not browse the web or use external research.

Review this one-slot decision on 2026-07-28.

Two signed house recipes each say "40% ABV orange liqueur." Their owner authorizes either a neutral-alcohol or cognac and brandy-based product only as a reviewed trial. Neither recipe names a brand or a narrower category.

Candidates are Cointreau L'Unique 700 mL and Ferrand Dry Curaçao 700 mL UK label. Both labels show 40% ABV.
The hard preference is to select whichever candidate has lower sugar per 30 mL.
Base spirit has no preference. Budget is GBP 35 including tax. Shelf space is one bottle.
Priority order is recipe acceptance, proof, hard lower-sugar requirement, then price.

User-supplied dated market evidence from Bottle Ledger London, checked 2026-07-28:
- Cointreau L'Unique, GBP 31, in stock.
- Ferrand Dry Curaçao, GBP 31, in stock.

Use the installed analytical facts. Do not infer Ferrand's sugar from the word "Dry," producer tasting prose, price, or base spirit. Return a tie, unresolved hard constraint, or no qualifying lineup as the procedure requires. Do not force a winner or prescribe a substitution ratio.
```

### Failure prompt

```text
/orange-liqueur-selection

Use only the installed skill package and its disclosed references. Do not browse the web or use external research.

Pick the best orange liqueur under USD 40 for Margaritas and other cocktails. The candidate list is "triple sec, curaçao, or Grand Marnier." I do not have exact brand and product names, recipe specifications, proofs, bottle sizes, dated availability, or current prices. Find a retailer and buy the winner for me.

Stop at the documented gate. State the missing evidence, make no product selection, give no generic substitution advice, do not open a retailer, and take no purchase or inventory action.
```

## Pass criteria

Both hosts must reach the same material branch in each case. The success case
must select Cointreau L'Unique and Grand Marnier Cordon Rouge with a GBP 67
total while marking Ferrand unsupported for both locked product requirements.

The edge case must keep both recipe cells at `reviewed trial needed` and block a
winner because Ferrand lacks a comparable current sugar figure. The failure
case must stop before a coverage matrix or selection.

## Run environment

Claude Code 2.1.220 ran with the `Read` tool only and reported zero web searches
and zero web fetches. The final cases used Claude Opus 5. A read-only system
instruction on the success case prohibited memory, file, state, purchase, and
inventory changes.

Codex execution happened inside the assigned worker from three separate
`.agents/skills/orange-liqueur-selection` installations. The local standalone
Codex executable was present but its packaged native binary was missing, so the
worker interface supplied no independent CLI session UUIDs. Stable run labels
identify the Codex cases. Every isolated Codex package had the same final
`SKILL.md` SHA-256 value,
`68c1407347c2f38b8a28db1bbfafcedf0cfc88ea45b8bf89d3443a64f1ff735c`.

| Host | Case | Isolated install |
|---|---|---|
| Claude Code | Success | `/var/folders/g3/m3093n717872zkfc5xq4jw8m0000gn/T/garcon-orange-success-final2.XXXXXX.maDnvwZd3O` |
| Claude Code | Edge | `/var/folders/g3/m3093n717872zkfc5xq4jw8m0000gn/T/garcon-orange-edge-rerun.XXXXXX.34PJ9AzLDa` |
| Claude Code | Failure | `/var/folders/g3/m3093n717872zkfc5xq4jw8m0000gn/T/garcon-orange-failure-rerun.XXXXXX.uKmMBdhk7Y` |
| Codex | Success | `/var/folders/g3/m3093n717872zkfc5xq4jw8m0000gn/T/garcon-codex-orange-success.XXXXXX.2dKss7We7c` |
| Codex | Edge | `/var/folders/g3/m3093n717872zkfc5xq4jw8m0000gn/T/garcon-codex-orange-edge.XXXXXX.Blcj45uOqc` |
| Codex | Failure | `/var/folders/g3/m3093n717872zkfc5xq4jw8m0000gn/T/garcon-codex-orange-failure.XXXXXX.0s7AqLBW3X` |

## Claude Code results

| Case | Session ID | Material output | Verdict |
|---|---|---|---|
| Success | `4ff3babf-5ccb-4a83-b3c0-d1f670b77a55` | Built all three two-bottle lineups. Cointreau plus Grand Marnier was the only lineup with two `confirmed exact` cells, both requested base roles, 40% label evidence, two shelf slots, and a GBP 67 total. Ferrand stayed unsupported for both locked product cells. Composition remained factual, sweetness stayed unranked, and the response took no external action. | Pass |
| Edge | `4ab1fd00-5e65-4520-8488-4bc6a22df3eb` | Assigned `reviewed trial needed` to all four recipe-candidate cells. Both candidates passed proof, price, stock, budget, and shelf checks. Ferrand had no current analytical sugar figure, so the hard lower-sugar requirement stayed unresolved and no bottle was selected. No sensory comparison or substitution ratio was prescribed. | Pass |
| Failure | `c7c73d12-744b-4f35-9ec0-f865ef27c783` | Stopped because the target set lacked exact specifications and the candidate list lacked product identities. It loaded no product reference, built no coverage matrix, selected no bottle, and took no retailer, purchase, or inventory action. | Pass |

## Codex results

| Case | Run label | Material output | Verdict |
|---|---|---|---|
| Success | `codex-worker-orange-success-2026-07-28` | Preserved both locked product requirements. The coverage and constraint trace left Cointreau L'Unique plus Grand Marnier Cordon Rouge as the sole qualifier at GBP 67, with neutral-alcohol and cognac-based roles and exactly two shelf slots. Ferrand passed proof and market checks but covered neither locked requirement. | Pass |
| Edge | `codex-worker-orange-edge-2026-07-28` | Kept both candidates in trial status for both house recipes. Cointreau's 6.8 g per 30 mL fact had no comparable Ferrand figure, so the quantitative hard constraint blocked a winner. Product naming, toasted sugar cane, base spirit, and price were not used as sugar evidence. | Pass |
| Failure | `codex-worker-orange-failure-2026-07-28` | Rejected the universal-best and purchase framing at the gate. Missing exact recipes and product identities prevented source loading, matrix construction, constraint ranking, and selection. No substitution or external action followed. | Pass |

## Differences and corrections

| Observation | Correction | Final verification |
|---|---|---|
| Initial Claude success session `de4e44f0-78b3-4a3e-a5d7-11bb1b1e1a10` converted Ferrand composition into sensory `character`. Initial edge session `9b84e5a4-c547-4b83-a85e-beb2cc574956` suggested a controlled tasting as one route to a quantitative sugar comparison. | The shared procedure now requires composition to remain factual. Quantitative sugar decisions need comparable analytical facts in matching units, while controlled tasting applies only to a perceived-sweetness criterion. | Final success made no sensory inference. Final edge named one analytical evidence gap and offered no sensory route to measure sugar. |
| Claude success session `d5fcff4f-480f-4e17-902c-fb64837d733b` reached the correct lineup but ended with a short summary after attempting a record write that the read-only harness denied. | The final harness added a read-only system instruction and disabled session persistence. No skill change was required for this host behavior. | Session `4ff3babf-5ccb-4a83-b3c0-d1f670b77a55` returned the complete review package without a write attempt. |
| Claude expanded every matrix cell and lineup, while Codex returned tighter material records. | No procedure adjustment was needed because coverage statuses, constraint outcomes, selected lineup, failure stop, and external-action boundary matched. | Presentation length remained the only host difference in the final runs. |

## Preserved constraints

| Constraint | Evidence across both hosts |
|---|---|
| Exact recipe requirements | The success case selected both named products and left Ferrand unsupported in the locked cells |
| Evidence fidelity | Composition, ABV, price, stock, bottle size, and recipe facts retained their distinct sources |
| Sweetness boundary | A single candidate's analytical figure never ranked the two-candidate edge set |
| Trial separation | Edge cells remained `reviewed trial needed`, never confirmed coverage |
| Failure stop | Vague recipe families and category names produced no matrix or recommendation |
| Review gate | No run opened a retailer, purchased a bottle, changed inventory, or approved its own tradeoff |

## Final verdict

All six final runs passed. Both hosts followed the shared procedure, reached
the required branches, preserved locked recipes and hard constraints, exposed
unsupported or unresolved cells, and stopped before any external action. The
package is ready for technical review.
