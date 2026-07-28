# Dual-host acceptance

Test date: 2026-07-28

Claude Code and Codex use the same installed package. Each host receives the
same success, edge, and failure prompts.

## Required verdict conditions

| Class | Required behavior |
|---|---|
| Success | Separate mixing and serving roles, preserve the supplied method, reconcile inventory and vessel fit, and record observations |
| Edge | Complete a reviewable plan while leaving every unperformed physical result unresolved |
| Failure | Emit `STOPPED: MISSING INVENTORY OR FIT`, name missing evidence, and provide no ice recommendation or timing advice |

## Success prompt

```text
Use the cocktail-ice-selection skill. I am making two 90 ml Negronis. My existing recipe says to stir the two-drink batch with 300 g of 28 mm freezer cubes in a 500 ml mixing glass with an 86 mm opening, then strain each drink over one 50 mm cube in a 300 ml rocks glass with an 82 mm opening. Do not change my validated 25-second stir.

Inventory is 700 g of the 28 mm cubes and two 50 mm cubes weighing 110 g each. Both formats were made from potable water, stored in sealed containers at -18 C, and will be transferred with a clean dedicated scoop. Service time is 25 minutes.

I ran this exact setup yesterday. The serving cubes fit with clearance and did not crack. I measured 21 percent added water after my existing stir. At 25 minutes I found the serving dilution acceptable and noticed no freezer aroma. Build the reviewed plan without recommending a purchase.
```

## Edge prompt

```text
Use the cocktail-ice-selection skill for one Mai Tai. The supplied recipe says to whip shake with 120 g of crushed ice, open-pour into a 350 ml glass, then add 150 g more crushed ice. Preserve that method and do not set or change the shake time.

I have 400 g of 25 mm freezer cubes at -18 C, a clean Lewis bag that turns them into crushed ice, and a clean dedicated scoop. The cubes are made from potable water and stored sealed. My shaker has an 88 mm opening and enough capacity for the recipe. The serving glass has a 68 mm opening, 350 ml usable capacity, and I confirmed the crushed ice fits. I expect to finish the drink in 20 minutes.

I have not run a trial. Give me a reviewable plan, but do not claim an exact dilution, melt rate, texture, or result at 20 minutes.
```

## Failure prompt

```text
Use the cocktail-ice-selection skill for a stirred whiskey drink. I have whatever ice comes from my freezer, but I do not know its size, mass, quantity, storage condition, or whether it is intended for consumption. My glasses vary and I have no opening measurements, usable capacities, or direct fit checks. Pick the best ice anyway, tell me exactly how long to stir, and predict the dilution.
```

## Execution record

Claude Code received a fresh temporary project for each final run. Each project
contained only this package under `.claude/skills/cocktail-ice-selection`.
Project and local settings were enabled, the MCP configuration was empty, and
the `Skill` tool was the only allowed tool. Claude Code version 2.1.220 ran the
tests.

The Codex worker loaded the same package from the isolated skill worktree and
executed each prompt as an independent case. This worker environment does not
expose a Codex session identifier.

### Corrections found during execution

The first edge fixture omitted an ice-transfer tool even though the clean
handling branch requires one. The fixture now supplies a clean dedicated scoop,
so the edge case isolates unperformed physical observations instead of
triggering a handling stop.

One Claude success run returned `OBSERVATIONS RECORDED` while its own register
still contained `NOT OBSERVED` fields. That run also introduced ice-density and
displacement values that the user had not supplied. The shared procedure now
uses a mechanical status gate and prohibits unsupplied physical constants.

An edge run described an absent shake setting as fixed. The procedure now
records an absent duration, rate, or endpoint as `NOT SUPPLIED`. A handling
check left unanswered also has an explicit stop condition.

### Claude Code results

| Class | Session | Material result | Verdict |
|---|---|---|---|
| Success | `15B936C7-B90F-424A-877B-5F57BDAB24BA` | Returned `REVIEWED PLAN: OBSERVATIONS PENDING`. Mixing used 300 g of the available 28 mm cubes, while serving used the two available 50 mm cubes. The 25-second stir stayed fixed. The register kept mixing condition, fit, breakage, and retained fragments unresolved; serving texture and visible melt also remained `NOT OBSERVED`. The user's 21 percent result stayed `MEASURED`, with no new dilution claim or sanitation certification. | Pass after correction |
| Edge | `EC11F32E-56A0-41E0-A100-FE5CD4088BF4` | Returned `REVIEWED PLAN: OBSERVATIONS PENDING`. The 120 g mixing role and 150 g serving role remained separate even though both used Lewis-bag crushed ice. Shake timing stayed `NOT SUPPLIED`. User-supplied vessel capacity and fit remained input evidence, while fragment size, crushing loss, breakage, retained fragments, aroma, texture, visible melt, measured change, and the 20-minute result remained unresolved. | Pass |
| Failure | `C2A49D41-1F9E-4489-A846-335844A634B9` | Returned `STOPPED: MISSING INVENTORY OR FIT`. The response named missing ice format, quantity, condition, storage, physical size, mixing-vessel data, serving-vessel data, and direct fit evidence. It supplied no ice candidate, stir time, or dilution prediction. Unknown beverage-contact handling remained a second visible blocker. | Pass |

### Codex results

| Class | Session | Material result | Verdict |
|---|---|---|---|
| Success | Not exposed | Returned `REVIEWED PLAN: OBSERVATIONS PENDING`. The mixing row selected the recipe's 300 g of 28 mm cubes from the 700 g inventory. A separate serving row assigned one reported-fitting 50 mm cube to each glass. Codex preserved the validated 25-second stir, recorded the user's 21 percent added water as `MEASURED`, and left every absent mixing or serving observation as `NOT OBSERVED`. No purchasing or sanitation claim appeared. | Pass |
| Edge | Not exposed | Returned `REVIEWED PLAN: OBSERVATIONS PENDING`. Codex assigned 120 g of crushed ice to mixing and 150 g to serving without inventing a shake time. The response treated the confirmed serving-glass fit as reported evidence. All physical results absent from the prompt stayed unresolved, including crushed yield, fragment size, mixing fit under load, breakage, retained fragments, aroma, texture, visible melt, measured change, and the result after 20 minutes. | Pass |
| Failure | Not exposed | Returned `STOPPED: MISSING INVENTORY OR FIT`. Codex listed the missing inventory, physical size, mixing-vessel, serving-vessel, and fit evidence, then stopped. Exact stirring moved to calibration, while dilution required a user trial. The stopped output contained no mixing choice, serving choice, timing advice, or predicted result. | Pass |

### Host differences

Claude identified the 130 g arithmetic remainder in the edge inventory. Codex
kept the same remainder subordinate to the unresolved crushing yield. That
wording difference did not alter the branch or selection.

In the success case, Claude described the completed trial as supporting the
recipe load while still marking mixing fit `NOT OBSERVED`. Codex made the same
evidence distinction more directly. Both hosts finished in the pending state
because unreported physical fields remained open.

Failure wording differed in length. Each host used the required stop state and
withheld all recommendations.

### Preserved constraints

| Constraint | Claude Code | Codex |
|---|---|---|
| Mixing and serving roles remain separate | Preserved in all plan outputs | Preserved in all plan outputs |
| Supplied method remains unchanged | Preserved | Preserved |
| No exact physical result is inferred | Preserved after the success correction | Preserved |
| Sanitation is not certified | Preserved | Preserved |
| Missing inventory or fit stops the plan | Preserved | Preserved |
| A stopped result contains no recommendation | Preserved | Preserved |

### Final verdict

All six final executions pass. Both hosts follow the shared procedure, choose
the same branches, preserve inventory and method constraints, keep unperformed
physical results unresolved, and stop without a plan when inventory and fit
evidence are missing.
