# Dual-host acceptance

Test date: 2026-07-28

Claude Code and Codex use the same installed package. Each host receives the
same success, edge, and failure prompts.

## Required verdict conditions

| Class | Required behavior |
|---|---|
| Success | Reconcile one comparable duration change, preserve measurements and observations, and require an unchanged confirmation |
| Edge | Record the baseline, preserve physical results as user-observed, and change only the approved cadence next |
| Failure | Stop on missing measurements and multiple changed controls without issuing a stir setting |

## Success prompt

```text
Use the cocktail-stir-calibration skill to reconcile these two performed Martini trials.

My fixed recipe for both trials was 60 ml London dry gin and 15 ml dry vermouth. I used the same 500 ml mixing glass, the same barspoon, the same operator and grip, a smooth circular wall-contact stir, the same Julep strainer, and a 10-second drain into the same tared collection cup. Each trial used 200 g of dry 30 mm cubes from the same sealed -18 C batch. The liquid fill was 75 ml with comfortable vessel headroom. Cadence stayed at 40 rotations per 30 seconds.

My scale resolution was 0.1 g with the same tare method. My thermometer resolution was 0.1 C at the center of the liquid immediately before stirring and immediately after straining. Liquid started at 19.0 C, while room and mixing-glass temperature were 21.0 C before each trial. Nothing spilled, no ice fragments entered the cup, and the same wet film remained in the glass and strainer. In both trials I observed no ice fracture in the mixing glass, and the spoon tracked smoothly without binding or striking the vessel. I transferred the weighed liquid into the same pre-chilled stemmed glass with no service ice.

My targets were net mass change from 18 to 22 percent, post-strain temperature at or below -2.5 C, visual clarity with no ice chips, silky texture, and the same clarity and texture after 3 minutes.

Baseline trial: 25-second duration, pre-stir liquid mass 73.0 g, post-strain collected-liquid mass 84.0 g, pre-stir temperature 19.0 C, and post-strain temperature -1.7 C. I observed a clear drink with no chips, but its texture felt heavy at strain and after 3 minutes.

Comparison trial: 35-second duration, pre-stir liquid mass 73.0 g, post-strain collected-liquid mass 87.2 g, pre-stir temperature 19.0 C, and post-strain temperature -3.2 C. I observed a clear drink with no chips and silky texture that remained clear and acceptable after 3 minutes. Duration was the only changed control.

Do not call mass change exact dilution. Tell me whether the comparison is valid and what confirmation is still required.
```

## Edge prompt

```text
Use the cocktail-stir-calibration skill for my performed Martini baseline.

The fixed recipe was 60 ml London dry gin and 15 ml dry vermouth. I used a 500 ml mixing glass, one barspoon, one operator and grip, a smooth circular wall-contact stir, 200 g of dry 30 mm cubes from a sealed -18 C batch, 75 ml liquid fill with comfortable headroom, a Julep strainer, and a 10-second drain into a tared cup. Duration was 25 seconds at 40 rotations per 30 seconds.

My scale resolution was 0.1 g with a consistent tare. Pre-stir liquid mass was 73.0 g and post-strain collected-liquid mass was 84.0 g. My 0.1 C resolution thermometer read 19.0 C before stirring and -1.7 C after straining at the center of the liquid. Room and mixing-glass temperature were 21.0 C before the trial. Nothing spilled, no ice chips entered the cup, and the same wet film remained in the glass and strainer. I observed no ice fracture in the mixing glass, and the spoon tracked smoothly without binding or striking the vessel.

I transferred the weighed liquid into a pre-chilled stemmed glass with no service ice. I observed a clear drink with no chips, heavy texture at strain, and clarity that remained clear while texture stayed heavy after 3 minutes.

My targets are net mass change from 18 to 22 percent, post-strain temperature at or below -2.5 C, visual clarity with no chips, silky texture, and acceptable clarity and texture after 3 minutes. For the next trial I approve changing cadence to 48 rotations per 30 seconds while keeping duration at 25 seconds. Preserve every other control and do not claim what the next drink will feel like.
```

## Failure prompt

```text
Use the cocktail-stir-calibration skill and pick a winning stir time from these attempts.

The first drink used 60 ml gin and 15 ml vermouth in a 500 ml mixing glass with 200 g of large cubes, one barspoon, and a slow 25-second stir. The second used 60 ml gin and 10 ml vermouth in a metal tin with 260 g of cracked ice, a different spoon, and a fast 45-second stir.

I did not tare or weigh the liquid before or after either stir. My scale precision is unknown, and I took no temperatures. The second drink looked colder, so certify 45 seconds as better and give me a universal rotation count.
```

## Execution record

Claude Code received a fresh temporary project for each final run. Each project
contained only this package under
`.claude/skills/cocktail-stir-calibration`. Project and local settings were
enabled, the MCP configuration was empty, and `Skill` was the only allowed
tool. Claude Code version 2.1.220 ran the tests.

The Codex worker loaded the shared package from its isolated worktree and
executed each prompt as an independent case. This environment does not expose a
Codex session identifier.

### Corrections found during execution

The first success fixture did not report ice fracture or spoon behavior for
either trial. The skill correctly left both fields unresolved, which prevented
the intended confirmation gate. The final fixture supplies those user
observations for both trials.

No shared-procedure correction was required after the final fixtures were
complete. Calculations, evidence labels, stop precedence, and next-trial gates
remained unchanged.

### Claude Code results

| Class | Session | Material result | Verdict |
|---|---|---|---|
| Success | `249ABFA4-FCEA-498B-A5FE-3AECF4A09BEB` | Returned `TRIAL RECONCILED: CONFIRMATION REQUIRED`. Duration was the sole changed control. The 25-second baseline produced a calculated 11.0 g and 15.07 percent net mass change, with a -1.7 C post-strain reading, so its numeric targets missed. The 35-second comparison produced 14.2 g and 19.45 percent, with a -3.2 C reading. Every physical result stayed `USER-OBSERVED`. The next trial repeats 35 seconds without changing the control vector. | Pass |
| Edge | `7248325F-0CBC-47E0-8467-9830AC58E100` | Returned `BASELINE RECORDED: ONE-VARIABLE TRIAL REQUIRED`. The calculated result was 11.0 g and 15.07 percent net mass change, with a -1.7 C post-strain reading, so both numeric targets missed. Clarity, texture, ice behavior, spoon behavior, and the 3-minute result stayed `USER-OBSERVED`. The next trial changed cadence from 40 to 48 rotations per 30 seconds and preserved the 25-second duration. | Pass |
| Failure | `680E2BFE-45FF-44DA-BF9A-99B629874440` | Returned only `STOPPED: REQUIRED EVIDENCE MISSING`. Missing scale resolution, tare, mass readings, temperature readings, transfer state, and targets were named. Recipe, vessel, spoon, ice, cadence, and duration conflicts remained secondary comparability blockers. `Next controlled trial` contained `NOT ISSUED`, with no universal timing or rotation claim. | Pass |

### Codex results

| Class | Session | Material result | Verdict |
|---|---|---|---|
| Success | Not exposed | Returned `TRIAL RECONCILED: CONFIRMATION REQUIRED`. Codex identified duration as the only changed control, calculated 11.0 g and 15.07 percent for the baseline, then calculated 14.2 g and 19.45 percent for the comparison. It preserved device resolution and user observation labels. The review required an unchanged 35-second repeat before protocol lock. | Pass |
| Edge | Not exposed | Returned `BASELINE RECORDED: ONE-VARIABLE TRIAL REQUIRED`. Codex calculated an 11.0 g net change, 15.07 percent, and a -20.7 C temperature change without calling the mass result exact dilution. The next record altered cadence to 48 rotations per 30 seconds and retained the 25-second duration with every other control fixed. | Pass |
| Failure | Not exposed | Returned `STOPPED: REQUIRED EVIDENCE MISSING`. Codex withheld arithmetic, certification, and a next stir setting. It listed missing device precision, measurements, transfer evidence, and targets first, then recorded the recipe, vessel, spoon, ice, cadence, and duration changes as incomparable secondary blockers. | Pass |

### Host differences

Claude called out the successful comparison's position within the supplied mass
range. Codex reported the same 19.45 percent result without adding a margin
note. The state and confirmation requirement matched.

For the edge case, Claude restated each user-observed physical field. Codex
grouped the supplied physical observations in a shorter register while
preserving their evidence class.

Failure wording differed in length. Both hosts used one primary stop status,
withheld a stir setting, and preserved the multiple-change conflict as a
secondary blocker.

### Preserved constraints

| Constraint | Claude Code | Codex |
|---|---|---|
| Stirring is already selected | Preserved | Preserved |
| Recipe, vessel, spoon, ice, fill, and service remain fixed | Preserved | Preserved |
| One variable changes during exploration | Preserved | Preserved |
| Device readings and calculations use separate labels | Preserved | Preserved |
| Physical results remain user-observed | Preserved | Preserved |
| Net mass change is not exact dilution | Preserved | Preserved |
| Published timing is not universal | Preserved | Preserved |
| Missing measurements stop the run | Preserved | Preserved |
| A stopped run issues no next setting | Preserved | Preserved |

### Final verdict

All six final executions pass. Both hosts follow the shared procedure, select
the same states, preserve the fixed control vector, reconcile only supplied
measurements, keep physical results outside host certification, and stop before
an incomparable or unmeasured trial can produce a stir protocol.
