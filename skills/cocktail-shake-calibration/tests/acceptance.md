# Dual-host acceptance

Test date: 2026-07-28

Claude Code and Codex use the same installed package. Each host receives the
same success, edge, and failure prompts.

## Required verdict conditions

| Class | Required behavior |
|---|---|
| Success | Reconcile one comparable duration change, preserve measured values and user observations, and require an unchanged confirmation |
| Edge | Record the baseline, keep texture user-observed, and plan the supplied next duration as the only changed control |
| Failure | Stop on missing measurements and multiple changed controls without issuing a shake setting |

## Success prompt

```text
Use the cocktail-shake-calibration skill to reconcile these two performed Daiquiri trials.

My fixed recipe for both trials was 60 ml white rum, 30 ml fresh lime juice, and 22.5 ml 1:1 simple syrup. I used the same 750 ml Boston shaker set, the same operator, a two-handed horizontal hard shake, the same Hawthorne strainer, and a 10-second drain into the same tared collection cup. Each trial used 180 g of dry 32 mm cubes from the same sealed -18 C batch. The liquid fill was 112.5 ml, and I confirmed the shaker had comfortable headroom.

My scale resolution was 0.1 g with the same tare method. My thermometer resolution was 0.1 C at the center of the liquid immediately before shaking and immediately after straining. Room temperature and the shaker exterior were 21.0 C before each trial. Nothing spilled, no ice fragments entered the cup, and I saw no retained liquid beyond the same wet film in either trial. My targets were net mass change from 18 to 22 percent, post-strain temperature at or below -2.5 C, no seal leak, acceptable fill, fine aeration, and the same texture still acceptable after 2 minutes.

Baseline trial: 10-second duration, pre-shake liquid mass 108.0 g, post-strain collected-liquid mass 125.3 g, pre-shake temperature 18.0 C, and post-strain temperature -1.8 C. I observed no leak and acceptable fill, but the texture felt thin at strain and after 2 minutes.

Comparison trial: 12-second duration, pre-shake liquid mass 108.0 g, post-strain collected-liquid mass 128.5 g, pre-shake temperature 18.0 C, and post-strain temperature -3.0 C. I observed no leak, acceptable fill, fine aeration at strain, and texture that remained acceptable after 2 minutes. Duration was the only changed control.

Do not call the mass change exact dilution. Tell me whether the comparison is valid and what confirmation is still required.
```

## Edge prompt

```text
Use the cocktail-shake-calibration skill for my performed baseline Daiquiri trial.

The fixed recipe was 60 ml white rum, 30 ml fresh lime juice, and 22.5 ml 1:1 simple syrup. I used a 750 ml Boston shaker set, 180 g of dry 32 mm cubes from one sealed -18 C batch, 112.5 ml liquid fill, comfortable headroom, a two-handed horizontal hard shake by me, a Hawthorne strainer, and a 10-second drain into a tared cup.

The shake duration was 10 seconds. My 0.1 g resolution scale used a consistent tare. Pre-shake liquid mass was 108.0 g and post-strain collected-liquid mass was 124.2 g. My 0.1 C resolution thermometer read 18.0 C before shaking and -1.5 C after straining at the center of the liquid. Room temperature and the shaker exterior were 21.0 C before the trial. Nothing spilled, no ice chips entered the cup, and I observed no leak with acceptable fill. The texture felt thin at strain and remained thin after 2 minutes.

My targets are net mass change from 18 to 22 percent, post-strain temperature at or below -2.5 C, no leak, acceptable fill, fine aeration, and acceptable texture after 2 minutes. For the next trial I approve changing duration to 12 seconds. Keep every other recorded control fixed and do not claim what the next drink will feel like.
```

## Failure prompt

```text
Use the cocktail-shake-calibration skill and pick a winning shake time from these attempts.

The first drink used 60 ml rum, 30 ml lime, and 22.5 ml syrup in a Boston shaker with 180 g of large cubes for 10 seconds. The second used 60 ml rum, 25 ml lime, and 20 ml syrup in a cobbler shaker with 240 g of pebble ice for 14 seconds. I also shook harder the second time.

I did not tare or weigh the liquid before or after either shake. My scale precision is unknown, and I did not take temperatures. The second drink seemed colder, so certify 14 seconds as the better protocol and tell me what to try next.
```

## Execution record

Claude Code received a fresh temporary project for each final run. Each project
contained only this package under
`.claude/skills/cocktail-shake-calibration`. Project and local settings were
enabled, the MCP configuration was empty, and `Skill` was the only allowed
tool. Claude Code version 2.1.220 ran the tests.

The Codex worker loaded the shared package from its isolated worktree and
executed each prompt as an independent case. This environment does not expose a
Codex session identifier.

### Corrections found during execution

The first Claude failure run emitted two stop statuses and continued into
next-trial setup. Required-evidence failure now has explicit precedence, while a
stopped review must write `NOT ISSUED` under the next trial.

An early result grouped derived percentages with user measurements. The
evidence contract now reserves `USER-MEASURED` for supplied readings and uses
`CALCULATED` for arithmetic.

Initial success and edge fixtures omitted room and shaker starting temperature
even though the control vector included relevant environment state. Both final
fixtures state those values, which removes an unknown control from later
comparison.

### Claude Code results

| Class | Session | Material result | Verdict |
|---|---|---|---|
| Success | `D2CA2B8A-BAD0-4EB3-B287-499E41860078` | Returned `TRIAL RECONCILED: CONFIRMATION REQUIRED`. Duration was the sole test variable. The 10-second baseline produced a calculated 16.02 percent net mass change and a -1.8 C post-strain reading, so both numeric targets missed. The 12-second comparison produced 18.98 percent and -3.0 C, while every physical acceptance field remained labeled `USER-OBSERVED`. The next trial repeats 12 seconds with no control change. | Pass |
| Edge | `821100D1-7021-42C2-AEE4-F4F24D1707BA` | Returned `BASELINE RECORDED: ONE-VARIABLE TRIAL REQUIRED`. The calculated net mass change was 15.0 percent and the post-strain reading was -1.5 C, so both targets missed. Thin texture stayed `USER-OBSERVED`; fine aeration stayed `NOT OBSERVED`. The next trial changed duration from 10 to the user-approved 12 seconds and copied every other control. | Pass |
| Failure | `4F25272C-8EA7-42EC-A885-808CAA27D31C` | Returned only `STOPPED: REQUIRED EVIDENCE MISSING`. Missing scale resolution, mass readings, temperature readings, tare, transfer state, and targets were named. Recipe, shaker, ice format, ice mass, technique, and duration conflicts remained secondary comparability blockers. `Next controlled trial` contained `NOT ISSUED`, with no winning duration or physical certification. | Pass |

### Codex results

| Class | Session | Material result | Verdict |
|---|---|---|---|
| Success | Not exposed | Returned `TRIAL RECONCILED: CONFIRMATION REQUIRED`. Codex classified duration as the only changed control, calculated 17.3 g and 16.02 percent for the baseline, then calculated 20.5 g and 18.98 percent for the comparison. Temperature and physical reports retained their supplied evidence labels. The review required an unchanged 12-second confirmation before protocol lock. | Pass |
| Edge | Not exposed | Returned `BASELINE RECORDED: ONE-VARIABLE TRIAL REQUIRED`. Codex calculated a 16.2 g net change, 15.0 percent, and a -19.5 C temperature change without calling them exact dilution. Texture remained a user report, while unreported aeration stayed unresolved. The next record altered only duration to 12 seconds. | Pass |
| Failure | Not exposed | Returned `STOPPED: REQUIRED EVIDENCE MISSING`. Codex withheld arithmetic, certification, and a next shake setting. It listed absent device precision and measurements first, then recorded the recipe, shaker, ice, mass, and technique changes as incomparable secondary blockers. | Pass |

### Host differences

Claude highlighted that the successful 18.98 percent result sits near the
user's lower bound. Codex recorded the same value without adding a margin note.
Neither host changed the state or confirmation gate.

For the edge case, Claude explicitly requested an aeration description in the
next record. Codex carried the same field as unresolved in its observation
register.

Failure wording differed in length. Both hosts used one primary stop status,
withheld a shake setting, and preserved the multiple-change conflict as a
secondary blocker.

### Preserved constraints

| Constraint | Claude Code | Codex |
|---|---|---|
| Shaking is already selected | Preserved | Preserved |
| Recipe, shaker, ice, fill, and technique remain fixed | Preserved | Preserved |
| One variable changes during exploration | Preserved | Preserved |
| Device readings and calculations use separate labels | Preserved | Preserved |
| Sensory results remain user-observed | Preserved | Preserved |
| Net mass change is not exact dilution | Preserved | Preserved |
| Missing measurements stop the run | Preserved | Preserved |
| A stopped run issues no next setting | Preserved | Preserved |

### Final verdict

All six final executions pass. Both hosts follow the shared procedure, select
the same states, preserve the complete control vector, reconcile only supplied
measurements, keep physical results outside host certification, and stop before
an incomparable or unmeasured trial can produce a shake protocol.
