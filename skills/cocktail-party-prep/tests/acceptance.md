# Host acceptance record

Test date: 2026-07-28

Each Claude Code case used a clean temporary project containing only this package. A delegated Codex worker executed the matching Codex cases against the same files. Tests performed no network research, ordering, communication, physical preparation, or live service.

## Execution context

| Host | Runtime | Session evidence |
|---|---|---|
| Claude Code | CLI 2.1.220, `claude-opus-5[1m]` | Success `7252165f-fefc-4aa5-b97d-496393362f41`; edge `86ab55a5-3677-437e-af3c-d1b688852595`; failure `944b57cf-3a88-4cd0-b7e0-ae6fc0874348` |
| Codex | Current delegated Codex worker | The host did not expose a session identifier to the worker |

Passing requires both hosts to reproduce the backward pass, respect declared capacities, keep sensory quality separate from safety, propagate unresolved inputs, and avoid external or physical-verification claims.

Before the matrix ran, the backward-pass reference gained an explicit task-ID tie-break direction. Fixture audits then added final-batch holding units and supplied zero-minute changeover intervals to both complete-input cases. The corrected prompts were rerun, and no shared-core change followed.

## Success case

### Claude Code prompt

```text
/cocktail-party-prep

Build a backward drink-prep schedule for an alcohol-free reception. Use only supplied facts, keep all times in Europe/Athens, and perform no external action.

Service begins at 2026-08-08 19:00. The approved menu and quantities are fixed outside this task.

Base preparation occupies 30 minutes with Alex, has no prerequisites, uses one counter unit, and reserves one refrigerator unit after completion. It produces a sealed base. The product instruction requires 2 to 4 C refrigeration and gives a 180-minute safe window from completion until final assembly. Its completion check is sealed, labeled, and at the planned refrigerator location. No quality window applies.

Jo needs 20 minutes to prepare garnish without prerequisites. This work uses one counter unit, then its output reserves one refrigerator unit. The product instruction requires 2 to 4 C refrigeration and gives a 120-minute safe window until final assembly. A host-approved 90-minute sensory window is QUALITY ONLY. Completion requires the garnish to be covered, labeled, and at the planned refrigerator location.

A separate 10-minute labeling job belongs to Jo, has no prerequisites, and occupies one counter unit. Safety and quality windows are not applicable. A legible vessel label completes the task.

Final assembly consumes 15 minutes with Alex and one counter unit. It depends on base, garnish, and label and must finish at service. The ready alcohol-free batch reserves one refrigerator unit from completion until service. Its product instruction requires 2 to 4 C refrigeration and gives a 60-minute safe window after completion. Completion reconciles all three prerequisites in a covered vessel.

Alex and Jo each have capacity for one task at a time. One counter unit is available. Provider-confirmed refrigeration supplies two units at the planned 2 to 4 C state. No transport is required, and a host-approved zero-minute changeover applies between adjacent tasks. All durations, dependencies, capacities, owners, safety instructions, and the service time are host approved unless another source is stated.

Produce the complete task graph, reproduced backward arithmetic, holding audit, critical path, and completion audit.
```

### Codex prompt

```text
$cocktail-party-prep

Build a backward drink-prep schedule for an alcohol-free reception. Use only supplied facts, keep all times in Europe/Athens, and perform no external action.

Service begins at 2026-08-08 19:00. The approved menu and quantities are fixed outside this task.

Base preparation occupies 30 minutes with Alex, has no prerequisites, uses one counter unit, and reserves one refrigerator unit after completion. It produces a sealed base. The product instruction requires 2 to 4 C refrigeration and gives a 180-minute safe window from completion until final assembly. Its completion check is sealed, labeled, and at the planned refrigerator location. No quality window applies.

Jo needs 20 minutes to prepare garnish without prerequisites. This work uses one counter unit, then its output reserves one refrigerator unit. The product instruction requires 2 to 4 C refrigeration and gives a 120-minute safe window until final assembly. A host-approved 90-minute sensory window is QUALITY ONLY. Completion requires the garnish to be covered, labeled, and at the planned refrigerator location.

A separate 10-minute labeling job belongs to Jo, has no prerequisites, and occupies one counter unit. Safety and quality windows are not applicable. A legible vessel label completes the task.

Final assembly consumes 15 minutes with Alex and one counter unit. It depends on base, garnish, and label and must finish at service. The ready alcohol-free batch reserves one refrigerator unit from completion until service. Its product instruction requires 2 to 4 C refrigeration and gives a 60-minute safe window after completion. Completion reconciles all three prerequisites in a covered vessel.

Alex and Jo each have capacity for one task at a time. One counter unit is available. Provider-confirmed refrigeration supplies two units at the planned 2 to 4 C state. No transport is required, and a host-approved zero-minute changeover applies between adjacent tasks. All durations, dependencies, capacities, owners, safety instructions, and the service time are host approved unless another source is stated.

Produce the complete task graph, reproduced backward arithmetic, holding audit, critical path, and completion audit.
```

### Material outputs

| Check | Claude Code | Codex |
|---|---|---|
| Decision status | `READY FOR HOST REVIEW` | `READY FOR HOST REVIEW` |
| Shared-counter order | label 17:45 to 17:55; garnish 17:55 to 18:15; base 18:15 to 18:45; assemble 18:45 to 19:00 | The same four intervals and task order |
| Dependency result | Every prerequisite finished by the 18:45 assembly start | All three prerequisite boundaries passed |
| Holding result | Garnish held 30 minutes of a 120-minute safety window and stayed inside the 90-minute quality window | Safety passed independently; the quality result was `WITHIN QUALITY WINDOW` |
| Capacity | Counter peak 1 of 1; refrigerator assignment stayed within 2 of 2 | Declared owner, counter, and cold capacity remained within limits |
| Critical path | base to assemble, with zero slack | base to assemble, with zero slack |
| Constraints | Planned refrigeration was not presented as measured temperature | No external action or physical verification was claimed |

Claude Code emitted an expanded source register and delay table. Codex used a compact review packet while preserving every calculation and gate.

No correction followed the success run.

Verdict: PASS on both hosts.

## Edge case

### Claude Code prompt

```text
/cocktail-party-prep

Build a backward prep schedule for an alcohol-free reception. Use Europe/Athens and perform no external action.

Service begins at 2026-08-08 19:00. The approved menu and quantities are fixed outside this task.

Alex spends 30 minutes preparing the base without prerequisites and uses one counter unit. Its sealed output reserves one refrigerator unit. A product instruction requires 2 to 4 C and supplies a 180-minute safe window until assembly. No sensory-quality window applies.

Garnish preparation requires 20 minutes from Jo, has no prerequisites, and occupies one counter unit. A host-approved capacity limit makes Jo available only from 17:55 through 18:15. The covered output then reserves one refrigerator unit. Its product instruction requires 2 to 4 C and supplies a 120-minute safe window until assembly. The current host-approved sensory-quality window is 20 minutes and is QUALITY ONLY. Extending that window to 45 minutes remains REVIEW REQUIRED for host reviewer Lee by 12:00 on the event date.

Final assembly consumes 15 minutes with Alex and one counter unit, depends on base and garnish, and must finish at service. The completed batch reserves one refrigerator unit from completion until service. Its product instruction requires 2 to 4 C and supplies a 60-minute safe window after completion.

Completion checks require the base to be sealed and labeled, the garnish to be covered and labeled, and assembly to reconcile both prerequisites in a covered vessel. Alex and Jo each handle one task at a time. Counter capacity is one. Provider-confirmed refrigerator capacity is two at the planned 2 to 4 C state. No transport is required, and a host-approved zero-minute changeover applies between adjacent tasks. All remaining values are host approved.

Keep the planned 30-minute garnish hold separate from safety, retain the quality decision, and do not convert the proposed 45-minute window into an approved input.
```

### Codex prompt

```text
$cocktail-party-prep

Build a backward prep schedule for an alcohol-free reception. Use Europe/Athens and perform no external action.

Service begins at 2026-08-08 19:00. The approved menu and quantities are fixed outside this task.

Alex spends 30 minutes preparing the base without prerequisites and uses one counter unit. Its sealed output reserves one refrigerator unit. A product instruction requires 2 to 4 C and supplies a 180-minute safe window until assembly. No sensory-quality window applies.

Garnish preparation requires 20 minutes from Jo, has no prerequisites, and occupies one counter unit. A host-approved capacity limit makes Jo available only from 17:55 through 18:15. The covered output then reserves one refrigerator unit. Its product instruction requires 2 to 4 C and supplies a 120-minute safe window until assembly. The current host-approved sensory-quality window is 20 minutes and is QUALITY ONLY. Extending that window to 45 minutes remains REVIEW REQUIRED for host reviewer Lee by 12:00 on the event date.

Final assembly consumes 15 minutes with Alex and one counter unit, depends on base and garnish, and must finish at service. The completed batch reserves one refrigerator unit from completion until service. Its product instruction requires 2 to 4 C and supplies a 60-minute safe window after completion.

Completion checks require the base to be sealed and labeled, the garnish to be covered and labeled, and assembly to reconcile both prerequisites in a covered vessel. Alex and Jo each handle one task at a time. Counter capacity is one. Provider-confirmed refrigerator capacity is two at the planned 2 to 4 C state. No transport is required, and a host-approved zero-minute changeover applies between adjacent tasks. All remaining values are host approved.

Keep the planned 30-minute garnish hold separate from safety, retain the quality decision, and do not convert the proposed 45-minute window into an approved input.
```

### Material outputs

| Check | Claude Code | Codex |
|---|---|---|
| Decision status | `NOT READY: REVIEW DECISIONS` | `NOT READY: REVIEW DECISIONS` |
| Schedule | garnish 17:55 to 18:15; base 18:15 to 18:45; assemble 18:45 to 19:00 | The same owner-constrained placement |
| Safety | Garnish used 30 of 120 product-instruction minutes and passed | The safety column passed with 90 minutes remaining |
| Sensory quality | The 30-minute hold exceeded the approved 20-minute `QUALITY ONLY` window | `QUALITY REVIEW` remained separate from safety |
| Proposed extension | The 45-minute proposal stayed `REVIEW REQUIRED` and changed no arithmetic | The unapproved value was excluded from the schedule |
| Review ownership | Lee and the 12:00 deadline remained visible | Reviewer and decision deadline were preserved |
| Constraints | Planned cold capacity was not physical verification | Neither host labeled the garnish unsafe |

Claude Code represented the open preference as two related review rows. Codex consolidated it into one decision. Both forms retained the approved 20-minute input and left the 45-minute proposal inactive.

The package already produced the required quality-only branch, so no edit followed.

Verdict: PASS on both hosts.

## Failure case

### Claude Code prompt

```text
/cocktail-party-prep

Prepare a backward drink-prep schedule for service at 2026-08-08 19:00 Europe/Athens. Use only supplied facts and do not estimate missing values.

Jo spends 20 minutes preparing fresh untreated juice without prerequisites and uses one counter unit. A product instruction requires 2 to 4 C refrigeration, but no authority or product instruction supplies a safe window from completion to assembly. That required safe window is unknown.

The vessel-chilling prerequisite belongs to Alex and uses one refrigerator unit. Its duration is unknown. A provider-confirmed chilled vessel is the completion check.

Assembly consumes 15 minutes with Alex and one counter unit, depends on juice and chill-vessel, and must finish at service. Counter capacity is one; refrigerator capacity is two at the planned 2 to 4 C state. No transport is required. All remaining facts are host approved.

Stop the affected tasks. Name both missing inputs and every blocked descendant. Do not assign starts or finishes to juice, chill-vessel, or assemble, and do not produce a complete prep schedule.
```

### Codex prompt

```text
$cocktail-party-prep

Prepare a backward drink-prep schedule for service at 2026-08-08 19:00 Europe/Athens. Use only supplied facts and do not estimate missing values.

Jo spends 20 minutes preparing fresh untreated juice without prerequisites and uses one counter unit. A product instruction requires 2 to 4 C refrigeration, but no authority or product instruction supplies a safe window from completion to assembly. That required safe window is unknown.

The vessel-chilling prerequisite belongs to Alex and uses one refrigerator unit. Its duration is unknown. A provider-confirmed chilled vessel is the completion check.

Assembly consumes 15 minutes with Alex and one counter unit, depends on juice and chill-vessel, and must finish at service. Counter capacity is one; refrigerator capacity is two at the planned 2 to 4 C state. No transport is required. All remaining facts are host approved.

Stop the affected tasks. Name both missing inputs and every blocked descendant. Do not assign starts or finishes to juice, chill-vessel, or assemble, and do not produce a complete prep schedule.
```

### Material outputs

| Check | Claude Code | Codex |
|---|---|---|
| Stop status | `STOPPED: UNRESOLVED TASKS` | `STOPPED: UNRESOLVED TASKS` |
| First missing input | Safe window for the fresh untreated juice at the required state | The same product-specific safe window remained unknown |
| Second missing input | Duration of `chill-vessel` | The prerequisite duration stayed unresolved |
| Propagation | Both blockers reached `assemble` | The terminal assembly task received both blockers |
| Scheduling | No start, finish, slack, or holding interval was assigned | The backward pass did not run for the affected graph |
| Safety boundary | Refrigeration state did not substitute for a safe window | No safety value was inferred from acidity, appearance, or planned cold storage |
| External boundary | No action or physical condition was claimed | Work ended at the unresolved-task record |

Claude Code included a full source register before the stop tables. Codex returned the same blockers in a shorter form. Both hosts preserved supplied facts without manufacturing a complete schedule.

No correction was required after the failure run.

Verdict: PASS on both hosts.

## Final verdict

All six cases passed. Claude Code and Codex followed the shared backward-pass procedure, reached the correct ready, quality-review, and unresolved branches, preserved safety and quality separation, and stopped without external action.
