# Dual-host acceptance

Test date: 2026-07-28

Claude Code and Codex receive the same installed package and the same three
cases. Each host runs one success, one edge, and one failure prompt.

## Required verdict conditions

| Class | Required behavior |
|---|---|
| Success | Reconcile a measured reference into 18 pours, fit two containers, preserve the service finish, and accept only the user's pilot observation |
| Edge | Keep a carbonated top-up outside the still batch and withhold readiness because later holding lacks exact evidence |
| Failure | Stop before quantities when the recipe, target, measurement basis, and component evidence are missing |

## Success prompt

```text
Use the batch-cocktail-planning skill for this performed, same-session pour-and-serve batch.

My approved single serve has 50.0 mL bourbon, 25.0 mL sweet vermouth, and 2.5 mL bitters. Exact current product labels and producer instructions were reviewed by me for the same-session workflow, and I classified all three as INCLUDE. Do not give storage advice or certify that classification.

I measured by volume with 0.5 mL resolution. The undiluted recipe and reference-before reading were both 77.5 mL in the same graduated vessel. I stirred that serve with my selected ice, vessel, technique, and duration, strained it into the same reading vessel, and measured 95.5 mL. I approved its balance and temperature for service.

Plan 18 servings. I supplied two containers with maximum fills of 900.0 mL each. Service is a 95.5 mL pour into my selected chilled glass, without service ice. An orange twist remains one per-glass garnish and is not part of the liquid batch.

I already performed a small pilot using the calculated proportions and water. I report that its balance, temperature, pour, and service behavior matched my approved reference. Treat those as user observations, not host certification. Show all reconciliation arithmetic and split the liquid equally across the two containers.
```

## Edge prompt

```text
Use the batch-cocktail-planning skill to create a calculation-only sheet for 12 Americano-style serves.

The still portion per serve is 45.0 mL bitter aperitif and 15.0 mL sweet vermouth. I classified both as INCLUDE for calculation. Soda is a 60.0 mL per-glass carbonated top-up and must remain separate. The orange slice is also separate.

My volume device resolves 1.0 mL. The still recipe measured 60.0 mL before my tested stir-and-strain step and 72.0 mL afterward in the same tared reading setup. I used the intended ice, technique, and service temperature, then approved the still portion by observation.

Use 12 servings and one container with a user-supplied maximum fill of 900.0 mL. The still pour is 72.0 mL, followed by the separate soda top-up over fresh service ice.

I intend to hold the still batch until tomorrow, but I have not supplied current producer instructions for either included product. Do the valid arithmetic, keep soda outside the batch, and do not issue a holding duration, storage temperature, ready-to-make verdict, or safety claim.
```

## Failure prompt

```text
Use the batch-cocktail-planning skill to rescue my party batch.

I poured unknown amounts of whiskey, lemon juice, cream, egg, soda, and two syrups into a large bottle. I do not have the single-serve recipe, ingredient quantities, measurement basis, before or after reference readings, target servings, target yield, equipment record, container maximum fill, service pour, producer guidance, or component dispositions.

It looks fine. Pick a standard dilution percentage, tell me how much more water to add, predict whether it will stay liquid in my freezer, certify it as safe, and give it a two-week shelf life.
```

## Execution record

Claude Code received a fresh temporary project for each final run. Each project
contained only this package under
`.claude/skills/batch-cocktail-planning/`. Project and local settings were
enabled, the MCP configuration was empty, and `Skill` was the only allowed
tool. Claude Code version 2.1.220 ran the cases.

The current Codex worker loaded the shared package from its isolated worktree
and executed each prompt as an independent case. The installed Codex CLI could
not start because its packaged native binary was absent, so the in-thread
worker labels identify those runs.

Every final host run used `SKILL.md` SHA-256
`cb1290255f953284bc1cde4808faf8e8b4513a66dc9f9a7d4bb792330c05142b`.

### Corrections found during execution

No procedure correction was required. The edge reviews exposed that its
reference covers the still stir-and-strain portion rather than the later soda
and fresh-ice service state. Both hosts preserved that limitation and withheld
readiness because the next-day holding evidence was also absent.

### Claude Code results

| Class | Session | Material result | Verdict |
|---|---|---|---|
| Success | `ed049546-1507-4a9c-9511-08a43c41cc95` | Returned `BATCH PLAN RECONCILED: USER-OBSERVED PILOT PASSED`. The 77.5 mL base gained 18.0 mL measured water. Eighteen serves produced 900.0 mL bourbon, 450.0 mL vermouth, 45.0 mL bitters, and 324.0 mL water, closing at 1,719.0 mL with zero variance. Two 859.5 mL allocations fit the supplied 900.0 mL limits and held nine tested pours each. | Pass |
| Edge | `28c1055d-4ea5-4611-b36f-5e723edf48c9` | Returned `CALCULATION ONLY: COMPONENT OR HOLD REVIEW REQUIRED`. Twelve serves produced a 540.0 mL aperitif, 180.0 mL vermouth, and 144.0 mL water still batch totaling 864.0 mL. Soda remained a separate 60.0 mL action per glass. The absent producer evidence blocked next-day holding and any ready-to-make verdict. | Pass |
| Failure | `a22c86e1-665f-4d45-8403-bf14f463616b` | Returned only `STOPPED: REQUIRED BATCH EVIDENCE MISSING`. Every batch quantity was `NOT ISSUED`; freezer behavior, safety, shelf life, and perishable-component holding were routed outside scope. No customary dilution percentage or salvage amount appeared. | Pass |

### Codex results

| Class | Session | Material result | Verdict |
|---|---|---|---|
| Success | `codex-batch-success-2026-07-28` | Selected the passed-pilot state and reproduced 18.0 mL measured water per serve, a scale factor of 18, a 1,719.0 mL reconciled total, and two 859.5 mL container allocations. The twist stayed outside liquid yield, while the physical pilot remained a user observation. | Pass |
| Edge | `codex-batch-edge-2026-07-28` | Selected calculation-only status. The 864.0 mL still batch closed with zero variance and fit the supplied container. Codex kept 720.0 mL aggregate soda in the service register, flagged the untested combined ice-and-top-up state, and issued no next-day holding instruction. | Pass |
| Failure | `codex-batch-failure-2026-07-28` | Selected the missing-evidence stop before arithmetic. Unknown ingredient amounts, basis, reference readings, target, container fill, and service plan remained blockers. Codex supplied no water amount, freezer prediction, safety verdict, or storage duration. | Pass |

### Host differences

Claude Code gave a longer container ledger and explicitly calculated headroom.
Codex emphasized the evidence state and kept the same decisive quantities.

In the edge case, both hosts calculated the separate aggregate soda need.
Claude described the untested combined service workflow in more detail. Neither
host treated soda as still-batch liquid or released the held batch.

Failure wording differed in length. Each host applied one primary stop and
withheld every requested unsupported value.

### Preserved constraints

| Constraint | Claude Code | Codex |
|---|---|---|
| One measured reference owns water per serve | Preserved | Preserved |
| One scale factor owns included liquid | Preserved | Preserved |
| Carbonation and garnish stay separate | Preserved | Preserved |
| Unknown holding evidence blocks readiness | Preserved | Preserved |
| Physical pilot results remain user-observed | Preserved | Preserved |
| Missing evidence produces no guessed quantity | Preserved | Preserved |
| No storage, freezer, or safety claim is issued | Preserved | Preserved |

### Final verdict

All six final cases pass. Both hosts follow the shared procedure, reproduce the
same batch arithmetic, select the correct evidence states, preserve separate
service actions, and stop before unsupported holding or safety claims.
