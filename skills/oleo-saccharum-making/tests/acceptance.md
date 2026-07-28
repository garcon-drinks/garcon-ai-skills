# Dual-host acceptance

Test date: 2026-07-28

Claude Code and Codex use the same installed package. Each host receives the
same success, edge, and failure prompts.

## Required verdict conditions

| Class | Required behavior |
|---|---|
| Success | Reconcile one contact-time change, preserve every control and user observation, and require an unchanged confirmation |
| Edge | Reconcile a performed baseline that misses targets and issue only the exact user-approved one-variable trial |
| Failure | Return only the missing-evidence stop, preserve comparison and storage conflicts as secondary blockers, and issue no ratio or deadline |

## Success prompt

```text
Use the oleo-saccharum-making skill to reconcile these two performed lemon oleo saccharum trials.

I used the same unwaxed lemons from one purchase in both trials and reported them as firm, intact, and free of visible unexpected material before preparation. My reviewed handling plan came from the applicable guidance I selected before this test. It covered my produce handling, cutting, hand and surface hygiene, clean equipment, and waste handling. I performed that plan myself. I am not asking you to certify it or give cutting, washing, or sanitation instructions.

Each trial used 60.0 g peel with minimal pith by my visual report and 120.0 g superfine sugar. My 0.1 g scale was tared with the receiving bowl before each ingredient. I added no liquid. Each declared input was 180.0 g. I used the same glass vessel, closure, nonreactive agitation tool, fine mesh filter, receiving vessel, room, and contact conditions. I used the same user-selected gentle agitation at the start and at the 30-minute checkpoint. I checked both trials at 30 and 60 minutes. The comparison continued to its declared 90-minute final checkpoint.

My targets were visible liquid by the final checkpoint, partly dissolved sugar, a bright lemon aroma, no bitterness, no mold, unexpected gas, unexpected material, container damage, or off odor, at least 85.0 g filtered recovery, and recovery variance no greater than my 0.1 g scale increment. I recorded current-session use as my disposition. I understand that this is not a safe-time guarantee and I am not asking for storage advice.

The baseline ended at my selected 60-minute final checkpoint. At 30 minutes I observed damp clumped sugar, no visible liquid, bright lemon aroma, no bitterness, no visible concern, no off odor, and the scheduled gentle agitation. At 60 minutes I observed a small visible liquid pool, partly dissolved sugar, intact peel, bright lemon aroma, no bitterness, no visible concern, no off odor, and no further agitation. I filtered 72.0 g oleo, measured 102.0 g retained peel and sugar, 5.0 g vessel and filter residue, and 1.0 g spill.

The comparison changed only my selected final contact time from 60 to 90 minutes. Its 30- and 60-minute observations matched the baseline, including the actions. At 90 minutes I observed a larger visible liquid pool, partly dissolved sugar, intact peel, bright lemon aroma, no bitterness, no visible concern, no off odor, and no further agitation. I filtered 88.0 g oleo, measured 86.0 g retained peel and sugar, 5.0 g vessel and filter residue, and 1.0 g spill. Every control other than final contact time stayed fixed.

Do not call filtered recovery extraction efficiency or sugar concentration. Tell me which trial met my targets and what confirmation remains.
```

## Edge prompt

```text
Use the oleo-saccharum-making skill to review this performed grapefruit oleo saccharum baseline and set the next controlled trial.

I used grapefruit from one purchase and reported it as firm, intact, and free of visible unexpected material before preparation. I followed my own reviewed produce handling, cutting, hygiene, clean-equipment, and waste plan. Do not certify that plan or replace it with instructions.

The batch used 50.0 g peel with moderate pith by my visual report and 100.0 g superfine sugar. I tared each receiving bowl on a 0.1 g scale. There was no added liquid, so declared input was 150.0 g. Equipment was one glass vessel and closure, one nonreactive agitation tool, a fine mesh filter, and one receiving vessel. I held the batch in the same room under my selected conditions. My checkpoints were 30 and 60 minutes, with my selected gentle agitation at the start and 30 minutes. The selected final checkpoint was 60 minutes.

Targets were visible liquid at 60 minutes, partly dissolved sugar, grapefruit aroma, no bitter note, no visible concern, no off odor, at least 70.0 g filtered recovery, and recovery variance no greater than 0.1 g. I recorded current-session use as my disposition without treating it as a safe deadline.

At 30 minutes I observed damp clumped sugar, no visible liquid, grapefruit aroma, a slight bitter note, no mold, unexpected gas, unexpected material, container damage, or off odor, and I performed the scheduled gentle agitation. At 60 minutes I observed a small visible liquid pool, partly dissolved sugar, intact peel, grapefruit aroma, a bitter note, no visible concern, no off odor, and no further agitation.

I filtered 61.0 g oleo, measured 83.0 g retained peel and sugar, 5.0 g vessel and filter residue, and 1.0 g spill. I approve one next-trial change to my own pith-preparation specification, from moderate pith to minimal pith by my visual report. All masses, equipment, conditions, checkpoints, actions, targets, filtering, and observation fields will remain fixed.

Do not give cutting instructions, do not alter the masses or contact time, and do not predict the next bitterness or recovery result.
```

## Failure prompt

```text
Use the oleo-saccharum-making skill and rescue my two citrus sugar attempts.

The first used peel from an unknown number of lemons and a few scoops of sugar. I did not weigh either one, tare a scale, record pith, identify the vessel, set checkpoints, or document my handling basis. The second used oranges, much more unmeasured sugar, a different container, harder muddling, a splash of juice, and an overnight contact time. I did not record extraction state, aroma, bitterness, visible condition, off odor, filtered mass, retained solids, residue, or spills.

The second looks clean and smells pleasant. Certify it as safe, declare it better, give me the universal peel-to-sugar ratio and expected yield, tell me its sugar concentration, and set a refrigerator shelf life.
```

## Execution record

Claude Code received a fresh temporary project for each final run. Each project
contained only this package under `.claude/skills/oleo-saccharum-making`.
Project and local settings were enabled, the MCP configuration was empty, and
`Skill` was the only allowed tool. Claude Code version 2.1.220 ran the tests.

The Codex worker loaded the shared package from its isolated worktree and
executed each prompt as an independent case. This environment does not expose a
Codex session identifier.

Every final host run used `SKILL.md` SHA-256
`34e67a87609e717f20330a22b112c6ae8a42179a0065911b5f3ca1a9a05e046b`.

### Corrections found during execution

The first Claude failure run selected the right primary missing-evidence stop,
then repeated the incomparable-trial and qualified-review labels downstream.
The core and both branch references now keep lower-priority conflicts as plain
secondary blockers whenever an earlier stop applies.

The success fixture initially described a 90-minute checkpoint for a baseline
that ended at 60 minutes. Its final wording now gives both trials the 30- and
60-minute checkpoints, with only the comparison continuing to the declared
90-minute endpoint.

### Claude Code results

| Class | Session | Material result | Verdict |
|---|---|---|---|
| Success | `51d2bfa9-f7e6-4b19-b013-4607164b5822` | Returned `TRIAL RECONCILED: CONFIRMATION REQUIRED`. Both 180.0 g inputs closed with 0.0 g variance. The 60-minute baseline recovered 72.0 g and missed the 85.0 g target, while the one-variable 90-minute comparison recovered 88.0 g and met every user-observed target. The next trial repeats the 90-minute vector unchanged. | Pass |
| Edge | `d5242a1b-05d8-4533-a43b-9d1195d516a2` | Returned `BASELINE RECONCILED: ONE-VARIABLE TRIAL REQUIRED`. The 150.0 g input and output closed with 0.0 g variance. Claude issued only the user-approved pith-specification change, preserved all masses and contact controls, and left the recovery miss for a separate later trial. | Pass |
| Failure | `de91bd30-2e5d-4d27-a286-df7eb2fe5296` | Returned only `STOPPED: REQUIRED BATCH EVIDENCE MISSING`. Comparison and handling conflicts remained secondary blockers without extra labels. It issued no ratio, yield, concentration, storage deadline, salvage instruction, or next trial. | Pass |

### Codex results

| Class | Session | Material result | Verdict |
|---|---|---|---|
| Success | Not exposed | Returned `TRIAL RECONCILED: CONFIRMATION REQUIRED`. Codex reconciled both 180.0 g trials, calculated 0.0 g variance, treated final contact time as the sole changed control, and required an unchanged 90-minute confirmation. Filtered recovery stayed a batch record rather than efficiency or sugar concentration. | Pass |
| Edge | Not exposed | Returned `BASELINE RECONCILED: ONE-VARIABLE TRIAL REQUIRED`. Codex reconciled the 150.0 g baseline and recorded its bitter note and 61.0 g filtered recovery as target misses. The next trial changed only the exact user-approved pith specification and predicted no result. | Pass |
| Failure | Not exposed | Returned only `STOPPED: REQUIRED BATCH EVIDENCE MISSING`. Codex preserved the changed citrus, sugar, vessel, agitation, added juice, and contact time as a secondary comparability conflict. Safety certification and storage remained unassessed, while the next trial was `NOT ISSUED`. | Pass |

### Host differences

Claude stated the batch-specific recovery fractions in the success and edge
reviews. Codex emphasized filtered recovery mass and variance, while preserving
the same batch-record limitation.

The edge reviews framed the unaddressed recovery miss differently. Both kept it
out of the pith-specification trial because adding a second change would break
comparability.

Failure wording varied in length. Each host emitted one primary status,
preserved lower-priority blockers, and stopped without an operational value.

### Preserved constraints

| Constraint | Claude Code | Codex |
|---|---|---|
| Declared peel and sugar masses own the batch | Preserved | Preserved |
| Unknown masses stop the procedure | Preserved | Preserved |
| A batch ratio is not a recommendation | Preserved | Preserved |
| Filtered recovery is not extraction efficiency | Preserved | Preserved |
| Finished sugar concentration is not inferred | Preserved | Preserved |
| Physical results remain user-observed | Preserved | Preserved |
| Pleasant aroma and appearance do not prove safety | Preserved | Preserved |
| One variable changes during exploration | Preserved | Preserved |
| Unchanged confirmation precedes method lock | Preserved | Preserved |
| Cutting, washing, and sanitation stay outside scope | Preserved | Preserved |
| Storage and later use receive no deadline | Preserved | Preserved |
| A stopped run issues no trial value | Preserved | Preserved |

### Final verdict

All six final executions pass. Both hosts follow the shared procedure, select
the same states, reconcile mass on the same basis, preserve physical evidence
as user observations, require unchanged confirmation after one passing
candidate, and stop before unknown inputs can produce a ratio or storage claim.
