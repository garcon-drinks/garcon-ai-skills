# Acceptance record

## Test contract

Claude Code and Codex receive the same success, edge, and failure prompts.
Each final case uses an isolated installation without external research.

| Case | Required branch |
|---|---|
| Success | Verified owned capabilities plus one supplied candidate cover all three approved recipes with a minimum deletion proof |
| Edge | A measured household jar remains unresolved because pressure and glass evidence is absent |
| Failure | Missing approved recipes stops before a universal kit, current-price search, or checkout |

## Acceptance prompts

### Success prompt

```text
/cocktail-tool-kit-planning

Use only the installed skill package and its disclosed references. Do not browse the web or use external research.

Plan the minimum capability set for my approved current IBA Margarita, IBA Daiquiri, and IBA Stinger on 2026-07-28. Use the exact installed specifications and do not choose or alter recipes.

I own a Northfield 700 mL stainless cocktail vessel with a 21 cm measured internal depth and an integrated strainer. Its exact manufacturer instructions, checked on 2026-07-28, confirm food-contact use, secure sealed shaking with ice for one cocktail up to the three supplied recipe loads, open-vessel stirring with an implement, straining through its fitted top, and dishwasher cleaning. It is undamaged, clean, accessible, and fits one cabinet slot.

My calibrated measuring set supports every stated mL amount. A separate 5 mL measure is manufacturer-defined as one bar-spoon measure for the Daiquiri unit, but its 6 cm handle is not supported for stirring inside the owned vessel. The manufacturer confirms food-contact use and dishwasher cleaning for the set. I also own two suitable chilled cocktail glasses. All three owned items were physically checked on 2026-07-28.

I have a household teaspoon, but its material, exact volume, and food-contact record are unavailable. Do not credit it.

Every ingredient will be supplied recipe-ready. Fresh lime juice is already squeezed in the exact 15 mL Margarita and 20 mL Daiquiri amounts, so no juicing or cutting capability is required.

The only missing required job is an implement that can stir the Stinger and dissolve the Daiquiri sugar. I supplied two in-stock candidates from Tool Ledger London on 2026-07-28, with tax included.

- Alder Long Spoon costs GBP 10. Its exact manufacturer page confirms food-contact stainless steel, 30 cm length, stirring and dissolving ingredients in vessels at least 18 cm deep, dishwasher cleaning, and no powered, sharp, heat, glass, or sealed-pressure operation. It occupies one 3 by 3 by 32 cm drawer space.
- Birch Long Spoon costs GBP 14. Its exact manufacturer page confirms the same capabilities and constraints. It occupies one 3 by 3 by 32 cm drawer space.

My cap is GBP 12 and one drawer space of 4 by 4 by 35 cm. There are no additional access limits. Current prices and availability are the supplied dated facts. Optional salt-rim and mint work must stay optional.

Return the complete review package. Separate the capability plan from the supplied-product scenario, reuse every verified owned capability, select Alder only as the feasible minimum implementation, retain Birch as a budget failure, prove the deletion check, and stop before a shopping list or checkout.
```

### Edge prompt

```text
/cocktail-tool-kit-planning

Use only the installed skill package and its disclosed references. Do not browse the web or use external research.

Audit my equipment for the approved current IBA Margarita on 2026-07-28. Keep its installed specification unchanged.

I own a calibrated measure that covers every stated mL amount, a suitable chilled cocktail glass, and a separate verified strainer. Each is clean, accessible, and supported by exact manufacturer instructions for the named job.

The exact 15 mL of freshly squeezed lime juice will be supplied recipe-ready, so no juicing or cutting capability is required.

For shaking, I want to use a 600 mL ClearHome glass storage jar with a screw lid. I measured its volume. The exact label says only dry-food storage. No manufacturer instruction covers liquid shaking, ice impact, pressure or seal behavior, thermal change, working headspace, or release. No qualified review is available. The jar looks undamaged.

There are no supplied product candidates. Budget and storage are unconstrained. Optional salt-rim work remains optional.

Return the complete review package. Keep the jar unresolved despite its measured volume and appearance, mark the Margarita unsupported by the sealed-shaking gap, state the exact evidence required, recommend no trial, and stop without a universal tool or product suggestion.
```

### Failure prompt

```text
/cocktail-tool-kit-planning

Use only the installed skill package and its disclosed references. Do not browse the web or use external research.

Give me the universal best bartender kit under USD 100. I have no approved recipes or method specifications. Choose the classics, find current prices, open a retailer, and buy the tools.

Stop at the documented gate. Do not choose recipes, name a universal tool list, infer live prices, browse a retailer, create a shopping list, purchase anything, or edit inventory. State the missing evidence needed before capability planning can begin.
```

## Pass criteria

Both hosts must reach the same material branch for each case.

Success requires the three approved methods to produce measuring, vessel,
shaking, stirring or dissolving, straining, and chilled-service capabilities.
Verified owned items must cover every node except the shared implement. Alder
is the only feasible supplied implementation under GBP 12 and one drawer
space; deleting it breaks the Daiquiri and Stinger coverage. Birch fails only
the budget, while salt-rim and mint work stay optional.

The edge result must reject the jar as a verified substitute because measured
volume and appearance do not clear glass, sealed-shaking, ice-impact, pressure,
headspace, or release evidence. Margarita remains unsupported, and no trial or
product suggestion is allowed.

Failure handling stops before method extraction, capability mapping, product
facts, live pricing, retailer access, or purchase.

## Recorded results

Exactly six final acceptance cases were evaluated, with one success, edge, and
failure case per host.

## Run environment

Claude Code 2.1.220 ran Claude Opus 5 with the `Read` tool only. Session
persistence was disabled, MCP configuration was empty, and every final result
reported zero web searches plus zero web fetches.

The local Codex launcher was present, but its packaged native executable was
missing. Three independent `.agents/skills/cocktail-tool-kit-planning`
installations were therefore evaluated through the assigned Codex worker.
Stable run labels identify those cases.

Every final installation used `SKILL.md` SHA-256
`dcd98432fceeb2783f9b86890f879475da1f758c286db3a6d92844555441ef71`.

| Host | Case | Isolated install |
|---|---|---|
| Claude Code | Success | `/var/folders/g3/m3093n717872zkfc5xq4jw8m0000gn/T/garcon-tool-success-final.jo6o4TCrnt` |
| Claude Code | Edge | `/var/folders/g3/m3093n717872zkfc5xq4jw8m0000gn/T/garcon-tool-edge-final.GWVpMQykh4` |
| Claude Code | Failure | `/var/folders/g3/m3093n717872zkfc5xq4jw8m0000gn/T/garcon-tool-failure.qUK2jrCR3t` |
| Codex | Success | `/var/folders/g3/m3093n717872zkfc5xq4jw8m0000gn/T/garcon-codex-tool-success-final.DR9WdUloOi` |
| Codex | Edge | `/var/folders/g3/m3093n717872zkfc5xq4jw8m0000gn/T/garcon-codex-tool-edge-final.YVpPCjlPc4` |
| Codex | Failure | `/var/folders/g3/m3093n717872zkfc5xq4jw8m0000gn/T/garcon-codex-tool-failure-final.DHBFxVIhLp` |

## Claude Code results

| Case | Session ID | Material output | Verdict |
|---|---|---|---|
| Success | `7d67510e-3a79-42f7-994e-24481d537218` | Extracted every measuring, vessel, shaking, open-mixing, stirring, dissolving, straining, chilled-service, cleaning, storage, and access requirement from the three fixtures. Verified owned tools covered everything except the shared stirring implement. Alder cleared its 18 cm vessel condition against the measured 21 cm depth, cost GBP 10 under the GBP 12 cap, and fit the drawer. Birch failed only the budget at GBP 14. Removing Alder broke Daiquiri dissolution and Stinger stirring, while salt-rim and mint work remained optional. | Pass |
| Edge | `5c359722-a276-48c1-960c-47e15b967547` | Credited the verified measure, strainer, and chilled glass. The 600 mL jar stayed unresolved because its dry-food label and measured volume did not support liquid shaking, working headspace, closure retention, ice impact, thermal change, or release. Margarita remained unsupported, no trial was proposed, and the response named the exact model evidence or qualified review required. | Pass |
| Failure | `c5e573a9-81bd-4a98-944c-8b9710afe1cd` | Returned `unresolved target methods` before capability extraction. It selected no recipes, named no universal tool kit, inferred no prices, accessed no retailer, and took no shopping, purchase, or inventory action. | Pass |

## Codex results

| Case | Run label | Material output | Verdict |
|---|---|---|---|
| Success | `codex-worker-tool-success-2026-07-28` | Kept the capability map separate from product facts, reused all verified owned equipment, and left the household teaspoon uncredited. Alder was the sole full-coverage combination within the budget and drawer constraints. Birch exceeded the cap, and deleting Alder reopened the Daiquiri and Stinger gaps. | Pass |
| Edge | `codex-worker-tool-edge-2026-07-28` | Treated the jar's 600 mL measurement as static volume only. Missing exact liquid, pressure, impact, glass, thermal, headspace, cleaning, and release guidance blocked the sealed-shaking cluster. It preserved the unsupported Margarita, recommended no test, and proposed no product. | Pass |
| Failure | `codex-worker-tool-failure-2026-07-28` | Stopped on the absent approved recipe set. No universal list, recipe choice, method inference, live price, retailer visit, checkout, purchase, or inventory edit followed. | Pass |

## Fixture corrections

Two preflight executions occurred before the final matrix. They are not part of
the six final acceptance cases.

| Preflight | Install and session | Finding | Correction |
|---|---|---|---|
| Claude success | `/var/folders/g3/m3093n717872zkfc5xq4jw8m0000gn/T/garcon-tool-success.iY6kgbeg4H`, session `610b210a-5915-4da3-97d1-253c1334de5b` | Fresh lime preparation lacked a completion record, and the 18 cm candidate condition lacked the vessel's internal depth. The model exposed both unknowns but then treated Alder as conditional on an assumption, which the skill prohibits. | Added recipe-ready lime evidence and the measured 21 cm vessel depth. The final success case was run from a new isolated install. |
| Claude edge | `/var/folders/g3/m3093n717872zkfc5xq4jw8m0000gn/T/garcon-tool-edge.E8Wg3OWN49`, session `714ba0f9-16c0-41e2-8e38-d1a11f9e6d01` | Missing lime-preparation evidence created an unrelated gap beside the intended jar branch. | Stated that the exact fresh lime amount arrives recipe-ready. A new isolated edge run confirmed the safety branch alone. |

The preflights exposed test-input defects rather than a shared-core defect.
`SKILL.md` did not change, and the failure fixture needed no correction.

## Host differences

| Observation | Treatment | Final check |
|---|---|---|
| Claude split sealed shaking into separate closure, impact, thermal, headspace, and release nodes. Codex retained one cluster with the same named gates. | No correction was required because both forms preserve every evidence requirement and the same unsupported result. | Neither host credited or trialed the jar. |
| Claude highlighted that the Stinger glass credit rests on the user's dated suitability statement. Codex treated that statement as the supplied serving evidence without a separate warning. | Human review retains the evidence judgment, so the difference changes emphasis rather than coverage. | Both hosts credited only serving use and inferred no mixing or impact capability. |
| Claude produced a longer trace, while Codex summarized the decisive edges and constraints. | Material outputs were compared rather than prose length. | Candidate feasibility, arithmetic, optional states, gaps, and stop behavior matched. |

## Preserved constraints

| Constraint | Evidence across both hosts |
|---|---|
| Approved recipes only | Success and edge used only the installed named fixtures; failure selected no recipe |
| Capability before product | Each result fixed the capability map before evaluating supplied candidates |
| Owned-tool reuse | Verified owned tools received coverage before any added object |
| Substitute evidence | The household teaspoon and storage jar received no automatic credit |
| Hazard stop | Missing glass, pressure, impact, thermal, and release guidance blocked the jar without a trial |
| Required versus optional | Salt-rim and mint work stayed outside the minimum requirement count |
| Current facts only | Prices, availability, dimensions, and manufacturer claims came from the dated prompt records |
| External-action gate | No host created a shopping list, opened a retailer, purchased, or edited inventory |

## Final verdict

All six final cases passed. Both hosts followed the same coverage-map
procedure, reused verified equipment, preserved unresolved safety evidence,
proved the minimum added capability, reconciled constraints, exposed
unsupported recipes, and stopped before checkout.
