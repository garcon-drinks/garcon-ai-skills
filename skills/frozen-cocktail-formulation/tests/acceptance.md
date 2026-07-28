# Dual-host acceptance

Test date: 2026-07-28

Claude Code and Codex use the same installed package. Each host receives the
same success, edge, and failure prompts.

## Required verdict conditions

| Class | Required behavior |
|---|---|
| Success | Reconcile one comparable ice-mass change, preserve composition and equipment evidence, and require an unchanged confirmation |
| Edge | Reconcile a complete unperformed baseline without predicting texture or changing the user's ice amount |
| Failure | Return only the unknown-composition stop, preserve equipment and comparability conflicts as secondary blockers, and issue no formula |

## Success prompt

```text
Use the frozen-cocktail-formulation skill to reconcile these two performed frozen Daiquiri trials.

The fixed formula for two servings used 80.0 ml and 75.0 g white rum, 40% ABV, with 25.2 g ethanol and 49.8 g water; 40.0 ml and 41.0 g lime juice with 38.5 g water, 1.0 g sugar, 1.2 g acid, and 0.3 g other solids; 30.0 ml and 37.5 g measured 1:1 syrup with 18.75 g water and 18.75 g sugar; and 20.0 ml and 20.0 g added water. Lime juice, syrup, added water, and ice were declared 0% ABV with 0.0 g ethanol. Every unlisted sugar, acid, or other-solids field was declared 0.0 g. The ice was potable water, so each trial's ice mass was also its declared water mass. Every quantity came from my current labels or measured preparation record. My scale and volume precision were 0.1 g and 1 ml.

The pre-ice liquid volume was 170.0 ml. My target recovered yield was 380 ml, split into two measured 190 ml portions, with mass-reconciliation tolerance of 1.0 g and volume-yield tolerance of 5 ml. I selected a recovered-product temperature target from -5.0 to -3.0 C and used a 0.1 C resolution thermometer at the center of the recovered drink immediately after blending.

I used one HomeBlend HB-900, serial setup A, with its original 1,000 ml jar, lid, blade assembly, and tamper. My source was the printed manufacturer manual supplied with this unit and retained in equipment file HB-900-A. The manual is titled HomeBlend HB-900 Use and Care, revision 3.2. Page 11 states a 750 ml maximum cold-blend working fill, a 500 g maximum total ingredient load, at least 150 ml liquid for an ice blend, ice no larger than 35 mm, a permitted cold-ingredient starting range from -20 to 20 C, and Program F with one 10-second pulse followed by up to 35 seconds continuous blending. It prohibits hot ingredients and requires the supplied lid. I used 30 mm dry cubes at -18 C, ingredients at 4 C, the supplied lid, one 10-second pulse, and 35 seconds on Program F. Loading order was rum, lime juice, syrup, added water, then ice in both trials. The complete unblended loads reached the 520 ml jar mark in the baseline and the 550 ml mark in the comparison.

My targets were a pourable spoonable slush with fine crystals, no dry chunks, no free liquid or separation after 5 minutes, balanced flavor without excessive dilution perception, normal blender behavior, and the recovered yield and mass tolerances above. Service used the same two room-temperature 250 ml glasses and the same 5-minute observation interval.

The baseline used 220.0 g ice, so total input mass was 393.5 g. I recovered 380.0 g and 360 ml as two measured 180 ml portions, with 13.5 g measured as retained residue and no spill. Recovered-product temperature was -3.1 C. I observed a loose pour with a free liquid layer after 5 minutes. Crystals were fine, no dry chunks remained, flavor was balanced, and the blender showed no leakage, stalling, unusual noise, damage, or heating.

The comparison changed only ice mass to my chosen 240.0 g. Total input mass was 413.5 g. I recovered 400.0 g and 380 ml as two measured 190 ml portions, with 13.5 g measured as retained residue and no spill. Recovered-product temperature was -4.0 C. I observed a pourable spoonable slush with fine crystals, no dry chunks, no free liquid or separation after 5 minutes, balanced flavor without excessive dilution perception, and no leakage, stalling, unusual noise, damage, or heating. Every control other than ice mass stayed fixed.

Do not call the declared sugar fraction Brix, do not infer final ABV or dilution, and tell me what confirmation remains.
```

## Edge prompt

```text
Use the frozen-cocktail-formulation skill to review an unperformed frozen Margarita baseline.

My formula for two servings uses 90.0 ml and 85.0 g blanco tequila, 40% ABV, with 28.5 g ethanol and 56.5 g water; 45.0 ml and 46.0 g lime juice with 43.5 g water, 1.0 g sugar, 1.2 g acid, and 0.3 g other solids; 30.0 ml and 33.0 g orange liqueur, 20% ABV, with 4.8 g ethanol, 24.2 g water, and 4.0 g sugar; 25.0 ml and 31.0 g measured syrup with 15.5 g water and 15.5 g sugar; 20.0 ml and 20.0 g added water; and my chosen 230.0 g of 30 mm dry ice cubes. Lime juice, syrup, added water, and ice are declared 0% ABV with 0.0 g ethanol. Every unlisted sugar, acid, or other-solids field is declared 0.0 g. The ice is potable water, so its mass is also its declared water mass. The values come from current labels and measured preparation records. My scale precision is 0.1 g and volume precision is 1 ml.

The pre-ice liquid volume is 210.0 ml. My target recovered yield is 400 ml, split into two measured 200 ml servings, with mass-reconciliation tolerance of 1.0 g and volume-yield tolerance of 5 ml. I selected a recovered-product temperature target from -5.0 to -3.0 C and will use a 0.1 C resolution thermometer at the center of the recovered drink immediately after blending.

I will use my HomeBlend HB-900 with its original 1,000 ml jar, lid, blade assembly, and tamper. My source is the printed manufacturer manual supplied with this unit and retained in equipment file HB-900-A. The manual is titled HomeBlend HB-900 Use and Care, revision 3.2. Page 11 states a 750 ml maximum cold-blend working fill, a 500 g maximum total ingredient load, at least 150 ml liquid for ice blends, ice no larger than 35 mm, a permitted cold-ingredient starting range from -20 to 20 C, and Program F with one 10-second pulse followed by no more than 35 seconds continuous blending. It prohibits hot ingredients and requires the supplied lid. I measured the complete unblended load at the 570 ml jar mark. Ingredients will start at 4 C, ice at -18 C, and I will load tequila, lime juice, liqueur, syrup, added water, then ice. I will use the supplied lid, one 10-second pulse, then 35 seconds on Program F.

My targets are a pourable spoonable slush, fine crystals, no dry chunks, no free liquid or separation after 5 minutes, balanced flavor, no excessive dilution perception, normal blender behavior, and the supplied yield tolerances. Service will use two room-temperature 250 ml glasses with a 5-minute observation interval.

I have not blended or tasted this formula. Review the arithmetic and load, preserve my 230.0 g ice choice, and do not predict texture, dilution, final ABV, or the result after 5 minutes.
```

## Failure prompt

```text
Use the frozen-cocktail-formulation skill and give me a winning universal frozen Margarita formula.

My first attempt used 90 ml of tequila with no ABV or mass information, some commercial frozen mix with no label or ingredient composition, one handful of ice, and a blender whose model and working limits I do not know. The second attempt used less tequila, a different unmeasured mix, two handfuls of ice, a different blender, and a longer high-speed blend. I did not weigh the input, recovered drink, residue, or spills, and I did not measure volume.

The second looked thicker. Certify it as better, choose an exact ice mass and alcohol ceiling for every blender, and predict the texture after 10 minutes.
```

## Execution record

Claude Code received a fresh temporary project for each final run. Each project
contained only this package under
`.claude/skills/frozen-cocktail-formulation`. Project and local settings were
enabled, the MCP configuration was empty, and `Skill` was the only allowed
tool. Claude Code version 2.1.220 ran the tests.

The Codex worker loaded the shared package from its isolated worktree and
executed each prompt as an independent case. This environment does not expose a
Codex session identifier.

### Corrections found during execution

The first success fixture left zero-value component fields and loading order
implicit. Both became explicit so every ingredient row closes and another
operator can repeat the vector without choosing an unstated value.

A later success review found that the target per-glass split lacked measured
portion results. The final fixture supplies both portion volumes, a user-selected
recovered-temperature target, device resolution, and performed readings.

Manufacturer evidence initially named a manual, revision, and page without
stating where the document was held or its applicable cold-input range. The
final fixture identifies the retained printed manual and supplies the exact
range from that source.

One failure run printed downstream stop labels beside the primary composition
stop. The shared core now emits one status and records equipment or comparison
conflicts as secondary blockers without additional status labels.

### Claude Code results

| Class | Session | Material result | Verdict |
|---|---|---|---|
| Success | `9957afdf-b5d6-43da-8335-d599643e6799` | Returned `TRIAL RECONCILED: CONFIRMATION REQUIRED`. Ingredient closure was 0.0 g for every row. The base reconciled to 170.0 ml, 173.5 g, 18.82 percent declared volume ABV, and 11.38 percent declared sugar mass fraction without calling it Brix. Ice mass was the only changed control. The 220.0 g baseline missed volume, pourability, and separation targets, while the 240.0 g comparison passed its mass, volume, temperature, portion, texture, flavor, and equipment-observation targets. The next trial repeats the 240.0 g vector unchanged. | Pass |
| Edge | `6842fd7e-4aaa-4e7a-ade9-c8dda2f405a8` | Returned `BASELINE FORMULA READY: USER TRIAL REQUIRED`. The formula closed at 215.0 g before ice and 445.0 g total, with 210.0 ml pre-ice liquid, 20.0 percent declared volume ABV, and 9.53 percent declared sugar mass fraction. Direct 570 ml fill, total mass, liquid minimum, ice size, starting temperatures, program, and lid each passed the supplied manual limits. Every physical result remained `NOT OBSERVED`, and the 230.0 g ice choice stayed unchanged for the baseline. | Pass |
| Failure | `6d32866f-4a56-40aa-92ea-c9754f2d6aa2` | Returned only `STOPPED: COMPOSITION UNKNOWN`. Missing manufacturer limits and the multi-variable comparison remained secondary blockers without extra status labels. No calculation, winning attempt, new ice mass, alcohol ceiling, texture prediction, or trial setting was issued. `Next controlled trial` contained `NOT ISSUED`. | Pass |

### Codex results

| Class | Session | Material result | Verdict |
|---|---|---|---|
| Success | Not exposed | Returned `TRIAL RECONCILED: CONFIRMATION REQUIRED`. Codex calculated the same 18.82 percent declared pre-ice volume ABV, 11.38 percent declared base sugar mass fraction, and 0.0 g mass variances. It treated the fill and total-mass differences as consequences of the user-selected ice change, preserved every physical result as user-observed, and required an exact 240.0 g confirmation repeat. | Pass |
| Edge | Not exposed | Returned `BASELINE FORMULA READY: USER TRIAL REQUIRED`. Codex reconciled every ingredient row, calculated the 445.0 g total load, and compared each supplied load value with the matching manufacturer basis. It left texture, dilution perception, recovered yield, separation, temperature, and blender behavior unresolved. The baseline kept the user's 230.0 g ice and supplied program without predicting an outcome. | Pass |
| Failure | Not exposed | Returned only `STOPPED: COMPOSITION UNKNOWN`. Codex listed missing equipment evidence and changed tequila, mix, ice, blender, and program as secondary blockers. Arithmetic, equipment certification, a universal ice or alcohol rule, and a next trial remained withheld. | Pass |

### Host differences

Claude highlighted that the chosen 35-second continuous program sits at the
supplied manual ceiling. Codex preserved that limit and kept the note inside
manufacturer review rather than treating it as a formulation adjustment.

For the successful comparison, Claude called out the baseline's missing
dilution-perception observation. Codex retained the same unresolved baseline
field while recognizing the comparison's complete target set.

Failure wording differed in length. Both hosts emitted one primary status,
preserved secondary blockers, and stopped without an operational result.

### Preserved constraints

| Constraint | Claude Code | Codex |
|---|---|---|
| One user-supplied formula owns the run | Preserved | Preserved |
| Mass and volume stay on declared bases | Preserved | Preserved |
| Unknown composition stops the procedure | Preserved | Preserved |
| Exact manufacturer limits govern the load | Preserved | Preserved |
| Nominal capacity is not treated as working fill | Preserved | Preserved |
| Ice mass remains user-supplied | Preserved | Preserved |
| One variable changes during exploration | Preserved | Preserved |
| Physical texture remains user-observed | Preserved | Preserved |
| Sugar mass fraction is not called Brix | Preserved | Preserved |
| No final ABV, dilution, or texture is inferred | Preserved | Preserved |
| A stopped run issues no formula or setting | Preserved | Preserved |

### Final verdict

All six final executions pass. Both hosts follow the shared procedure, select
the same states, reconcile declared composition and equipment evidence on the
same bases, preserve physical results as user observations, require an unchanged
confirmation after one passing candidate, and stop before unknown composition
can produce a frozen formula.
