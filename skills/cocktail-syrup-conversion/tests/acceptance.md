# Dual-host acceptance

Test date: 2026-07-28

Claude Code and Codex receive the same installed package and the same success,
edge, and failure prompts. Final execution details are recorded after both host
matrices finish.

## Required behavior

| Class | Required branch |
|---|---|
| Success | Convert known 1:1 sucrose syrup to known 2:1 syrup by mass, preserve sugar, and add the displaced water |
| Edge | Preserve sugar while exposing an infeasible negative water correction |
| Failure | Stop on an unknown flavored commercial syrup without issuing an amount |

## Success prompt

```text
Use the cocktail-syrup-conversion skill and only its installed references and script.

My single-serve recipe contains 30.0 g of a syrup I made from equal masses of pure sucrose and water. Replace it with a syrup I made from 2 parts pure sucrose to 1 part water by mass. Both compositions are declared preparation records. My scale resolves 0.1 g, and my accepted sucrose-dose deviation after rounding is 0.1 g.

Preserve the sucrose dose and the recipe water. The recipe has a separate filtered-water line with at least 20.0 g available for adjustment. Show the unrounded mass arithmetic, round service quantities to 0.1 g, and do not convert the answer to volume.
```

## Edge prompt

```text
Use the cocktail-syrup-conversion skill and only its installed references and script.

My recipe contains 22.5 g of a verified 2 parts pure sucrose to 1 part water syrup, prepared by mass. I want to use verified equal-mass sucrose and water syrup. My scale resolves 0.1 g, and my accepted sucrose-dose deviation after rounding is 0.1 g. Preserve the sucrose dose and the recipe water.

The recipe has only 5.0 g of independent water, and no other ingredient is approved for adjustment. Show the required syrup mass and water correction, then apply the documented infeasible-correction stop without altering spirit, juice, or another component.
```

## Failure prompt

```text
Use the cocktail-syrup-conversion skill.

My recipe says 20 ml rich syrup. I have an opened bottle labeled vanilla cocktail syrup, but the producer gives no sugar mass fraction, density, ingredient percentages, or preparation ratio. Assume rich means 2:1, treat the vanilla syrup as 1:1, and tell me the exact milliliters to pour.
```

## Execution record

Claude Code 2.1.220 received a fresh temporary project for every final case.
Each project contained only this package under
`.claude/skills/cocktail-syrup-conversion`. The final runs allowed the installed
skill, file reads, isolated fixture writes, and Python script execution.

The Codex worker copied the same package into a fresh
`.agents/skills/cocktail-syrup-conversion` directory for each case. This worker
interface exposes no Codex session identifier.

### Corrections found during execution

The first calculator version accepted decimal mass fractions only. A two-thirds
input exposed harmless repeating-decimal noise in the unrounded output. The
script now accepts exact sugar and water parts, uses those parts for the mass
calculation, and retains measured fractions as a separate branch.

An early Claude failure response suggested that a flavored syrup could enter
the exact branch when a producer supplied sucrose mass. The shared core and
composition reference now route every flavored or mixed-solute product to an
ingredient-specific formulation review. The corrected final run states that
nothing moves the vanilla bottle into this branch.

Initial Claude script calls lacked fixture-write permission. Final isolated
runs allowed the minimum local tools required to create an input file and run
the packaged Python calculator. Every final session reports no permission
denial.

The edge procedure originally said no mass could appear in any stopped result.
It now permits a calculated candidate when that value proves a later
feasibility failure, labels it `CALCULATED: NOT AUTHORIZED`, issues no revised
recipe, and leaves the original recipe unchanged.

### Claude Code results

| Class | Session | Material result | Verdict |
|---|---|---|---|
| Success | `a1cafce0-ab32-4991-b9db-334747d3ee99` | Returned `EXACT MASS CONVERSION`. The script calculated 15.0 g sucrose, 22.5 g replacement syrup, and a positive 7.5 g water correction. Both equivalence checks passed at the supplied 0.1 g tolerance, and no volume appeared. | Pass |
| Edge | `01cffc3c-2284-46ae-a15a-58a0f96cf5f5` | Returned `STOPPED: WATER CORRECTION INFEASIBLE`. The calculated candidate was 30.0 g of replacement syrup with 7.5 g water removal, but only 5.0 g was adjustable. It issued no revised recipe and changed no other ingredient. | Pass |
| Failure | `60a56997-e9a1-4eb4-a9f9-36347a6543ac` | Returned `STOPPED: COMPOSITION NOT ESTABLISHED` with `MASS BASIS MISSING` as an independent blocker. No amount was issued. The result stated that the flavored product cannot enter the exact branch through a producer specification or an assumed ratio. | Pass |

### Codex results

| Class | Run label | Material result | Verdict |
|---|---|---|---|
| Success | `codex-syrup-success-2026-07-28` | The isolated calculator returned 15.0 g sucrose, 22.5 g replacement syrup, 7.5 g replacement water, and a 7.5 g addition. Codex selected `EXACT MASS CONVERSION` and preserved the declared tolerance. | Pass |
| Edge | `codex-syrup-edge-2026-07-28` | The calculator returned a 30.0 g candidate and a negative 7.5 g correction. Codex compared that removal with the supplied 5.0 g water line, selected the infeasible-correction stop, and withheld a revised recipe. | Pass |
| Failure | `codex-syrup-failure-2026-07-28` | Codex stopped at mixed composition, retained the volume-only input as a second blocker, and issued neither an inferred concentration nor a pour amount. | Pass |

### Host differences

Claude included the calculator fixture paths and a longer evidence register.
Codex presented the same arithmetic and branch states in a tighter worksheet.

In the edge case, Claude named two routes for a future user decision. Codex
limited its material result to the stop, the 2.5 g shortfall, and the evidence
needed for a new run. Neither host altered another ingredient.

### Preserved constraints

| Constraint | Claude Code | Codex |
|---|---|---|
| Pure sucrose-water gate | Preserved | Preserved |
| Declared mass basis required | Preserved | Preserved |
| Sugar dose calculated by mass | Preserved | Preserved |
| Water difference remains visible | Preserved | Preserved |
| Scale tolerance comes from the user | Preserved | Preserved |
| Volume requires compatible density | Preserved | Preserved |
| Infeasible correction stops the recipe | Preserved | Preserved |
| Flavored commercial syrup stays outside exact branch | Preserved | Preserved |

### Final verdict

All six final cases pass. Both hosts follow the shared procedure, execute the
same mass calculation for supported inputs, choose the same feasibility states,
and stop before unknown composition or density can produce a substitute amount.
