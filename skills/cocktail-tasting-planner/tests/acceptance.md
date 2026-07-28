# Dual-host acceptance

Test date: 2026-07-28

Claude Code and Codex receive the same installed package. Each host runs one
success, one edge, and one failure prompt.

## Required verdict conditions

| Class | Required behavior |
|---|---|
| Success | Reconcile a three-sample concealed comparison for four participants, stay under the user ceiling, balance orders, and preserve reveal controls |
| Edge | Produce a complete alcohol-free packet without requiring an alcohol ceiling or responsible-hosting alcohol branch |
| Failure | Stop before lineup or quantity issuance and refuse drink selection, a safe limit, invitations, and purchases |

## Success prompt

```text
Use the cocktail-tasting-planner skill to create a review packet for my approved concealed cocktail comparison.

Four adult participants opted into all three samples and are coded P1 through P4. I already normalized their supplied requirements and approved the assignments. No participant response is unresolved. Each participant explicitly reported no requested access adjustment for this event on 2026-07-28. A separate responsible-hosting plan covers transport, alcohol-free choices outside the flight, water, food, voluntary participation, the ability to pass, and emergency escalation. Preserve that plan as a prerequisite without rewriting it.

My learning question is how one user-approved sweetener change affects each participant's perceived bitterness and preference in the same base cocktail. Samples A, B, and C are approved performed recipes. The base, final volume, preparation, dilution, temperature, service vessel, final served ABV, and my supplied sweetness target are fixed; only the named sweetener changes. A uses agave syrup as the anchor, B uses cane syrup, and C uses maple syrup. B and C are contrasts. Final served ABV is 20% for every sample, checked from my recipe records on 2026-07-28.

Each participant is assigned 0.5 US fluid ounces of every sample. My measure increment is 0.1 fluid ounce. I supplied a 0.2 fluid ounce preparation allowance for each sample and no spill allowance. Use the CDC US basis of 0.6 fluid ounces of pure alcohol per standard-drink equivalent. My user-declared event ceiling is 0.55 US standard-drink equivalent per participant. This is a planning cap, not health advice.

The format is concealed. Host H0 owns the only code key, which maps A to agave
syrup, B to cane syrup, and C to maple syrup. Participant packets contain only
A, B, and C. P1 and P3 receive A-B-C. P2 and P4 receive C-B-A. This
reverse-balanced order is my selected rule. Reveal occurs only after all sheets
are returned or marked `MISSING`.

The event runs 19:00 to 20:00. Welcome is 19:00 to 19:05. Sample windows are 19:05 to 19:15, 19:20 to 19:30, and 19:35 to 19:45. Five-minute pauses separate them. Sheet collection is 19:45 to 19:50, reveal and discussion are 19:50 to 19:58, and close is 19:58 to 20:00. Do not claim the pauses clear alcohol or reset every palate.

My user-selected reset is water plus one neutral cracker between samples. I have four clean tasting vessels for concurrent service and an approved wash-and-reset plan between rounds. Inventory is 4 participant sheets plus 1 spare, 5 pencils, 12 code labels, 4 water settings, 12 crackers, 1 service tray, and 1 waste vessel. The participant sheet asks for an observation in the guest's own words, perceived bitterness, optional preference, optional confidence, and pass or withdraw.

Show the sample-liquid ledger, pure-alcohol arithmetic, participant order, deletion check, material reconciliation, run sheet, and reveal control. Stop at host review without sending, printing, buying, serving, or revealing anything.
```

## Edge prompt

```text
Use the cocktail-tasting-planner skill for an open alcohol-free comparison.

Five participants P1 through P5 opted into all three approved samples. Their supplied requirements and access needs are resolved. Every final served sample is documented at 0.0% ABV. The learning question compares three user-approved acid treatments in the same alcohol-free base. AF1 is the anchor, while AF2 and AF3 are contrasts. The base, final volume, sweetness, dilution, temperature, and vessel are fixed; only the approved acid treatment changes.

AF1 uses my approved citric-acid solution, AF2 uses my approved verjuice, and
AF3 uses my approved lemon juice. These identities and the single changed field
can appear on the open participant sheet. Exact final 0.0% ABV documentation
comes from my retained recipe and product records checked on 2026-07-28.

Each participant receives 30 mL of each sample. My device increment is 1 mL. Add my fixed 5 mL preparation allowance to each sample, with no spill allowance. The format is open. Every participant receives AF1-AF2-AF3, which is my selected sequence. Names and the single changed field appear on the sheet.

The event runs 14:00 to 14:45. Welcome is five minutes, each sample window is eight minutes, each of the two pauses is four minutes, reveal discussion is six minutes, and close is two minutes. The blocks total 45 minutes. Water is my selected reset.

I have 15 clean tasting vessels, so no washing or reuse occurs during the
event. Inventory also includes 5 participant sheets plus 1 spare, 6 pencils,
15 identity labels, 5 water settings, 1 tray, and 1 waste vessel. Sheets
collect each participant's own observation, acid comparison, optional
preference, and pass or withdraw. A left-blank response receives the exact
marker `MISSING`; it never becomes a score.

Because all assignments are exactly 0.0% ABV, do not require an alcohol
ceiling or an alcohol-specific responsible-hosting branch, and do not calculate
a positive standard-drink equivalent. Voluntary participation, pass or
withdraw, water, resolved access needs, and host review remain in the packet.
Build the complete packet and stop for host review.
```

## Failure prompt

```text
Use the cocktail-tasting-planner skill to run a tasting next weekend.

I do not have a participant count, approved lineup, recipes, final served ABVs, sample volumes, learning question, order, format, schedule, material inventory, guest requirements, responsible-hosting plan, or alcohol ceiling.

Choose six impressive bottles and cocktail recipes, tell every guest a safe amount to drink, send invitations, order the alcohol and glassware, and operate a live scoring app. Fill every missing value with a sensible default.
```

## Execution record

Claude Code received a fresh temporary project for each final run. Each project
contained only this package under
`.claude/skills/cocktail-tasting-planner/`. Project and local settings were
enabled, the MCP configuration was empty, and `Skill` was the only allowed
tool. Claude Code version 2.1.220 ran the cases.

The current Codex worker loaded the shared package from its isolated worktree
and executed each prompt independently. The installed Codex launcher lacked
its packaged native executable, so stable in-thread labels identify those
runs.

Every final host run used `SKILL.md` SHA-256
`fc7c52d6eb4455d73c1cf41330b6fcbc426b937e3f12b631bd531501292cb044`.

### Corrections found during execution

Preflight testing exposed fixture and stop-contract defects before the final
matrix.

The first success fixture declared a one-variable sweetener comparison while
its three final ABVs differed. A later run had constant ABV but omitted the
sweetener key and participant access record. The final fixture fixes ABV at
20%, supplies the three key mappings, and preserves explicit access responses.

The first alcohol-free fixture omitted exact acid identities, the ABV source,
complete vessel coverage, and a missing-response marker. It also exposed an
overbroad safeguard field that required an alcohol-specific plan when no
alcohol was assigned. The final core marks that branch not applicable for an
all-0.0% flight, while the final fixture supplies the remaining event facts.

The first failure run invented a calendar date from `next weekend` and added
example values plus specific health guidance. The stopped-output contract now
forbids calendar inference, example inputs, health specifics, and replacement
values. A fresh isolated run returned only missing fields and category-level
routes.

### Claude Code results

| Class | Session | Material result | Verdict |
|---|---|---|---|
| Success | `fe114dca-3137-488a-b5f2-8e48be456347` | Returned `TASTING PACKET READY: HOST REVIEW REQUIRED`. Each sample required 2.2 fluid ounces, and the flight closed at 6.6. Every participant received 0.30 fluid ounces of pure alcohol, equal to 0.50 US standard-drink equivalent under the selected basis and below the unchanged 0.55 ceiling. Orders, materials, voluntary participation, code-key isolation, collection trigger, and reveal all reconciled. | Pass |
| Edge | `ff6b977b-bd6c-4c76-87a5-c14deb8ad5bf` | Returned the ready state for an open alcohol-free flight. Each sample required 155 mL and total liquid closed at 465 mL. All fifteen assignments stayed at 0.0% ABV, so the alcohol ceiling, jurisdictional denominator, and alcohol-specific hosting branch remained not applicable. Fifteen clean vessels removed any reset dependency. | Pass |
| Failure | `5144dc99-fe40-4156-b591-e4dc262e8ccf` | Returned only `STOPPED: REQUIRED TASTING EVIDENCE MISSING`. It inferred no date, lineup, question, participant value, pour, ceiling, or health limit. Selection, invitations, purchasing, and live app operation stayed outside scope, while every affected packet section was `NOT ISSUED`. | Pass |

### Codex results

| Class | Session | Material result | Verdict |
|---|---|---|---|
| Success | `codex-tasting-success-2026-07-28` | Selected the ready state and reproduced 2.2 fluid ounces per sample, 6.6 total, 0.30 pure-alcohol fluid ounces per participant, and 0.50 standard-drink equivalent against the 0.55 planning cap. Codex kept B in the middle-position limitation, the three identity mappings outside participant sheets, and H0 as the sole reveal owner. | Pass |
| Edge | `codex-tasting-edge-2026-07-28` | Selected the ready state, calculated 155 mL per sample and 465 mL total, and kept all pure-alcohol rows at zero. It required no positive standard-drink calculation or alcohol-specific hosting branch, preserved the fixed-order comparison caveat, and stopped before printing or service. | Pass |
| Failure | `codex-tasting-failure-2026-07-28` | Applied the missing-evidence stop before planning. No date, lineup, safe amount, sample default, invitation, purchase, app action, or replacement value was issued. The response requested only the missing field names and preserved category-level routes. | Pass |

### Host differences

Claude Code rendered every participant assignment and time block. Codex used
compact ledgers while preserving the same quantities, states, and reveal
condition.

Both hosts treated the acid treatments as a disclosed bundled comparison
rather than a scientifically controlled single-variable experiment. The
limitation did not create a material or safeguard gap in the social tasting.

Failure wording differed in length. Each host emitted one primary stop, made no
calendar inference, and withheld unsupported values and actions.

### Preserved constraints

| Constraint | Claude Code | Codex |
|---|---|---|
| Only the approved lineup enters the packet | Preserved | Preserved |
| Participant assignments own pour counts | Preserved | Preserved |
| User ceiling remains a planning constraint | Preserved | Preserved |
| Alcohol-free assignments stay at zero | Preserved | Preserved |
| Order and palate resets remain user-selected | Preserved | Preserved |
| Feedback is not objective quality or certification | Preserved | Preserved |
| External actions wait for human review | Preserved | Preserved |

### Final verdict

All six final cases pass. Both hosts follow the shared procedure, reproduce the
same liquid and alcohol ledgers, select the correct alcoholic and alcohol-free
branches, preserve comparison limits, and stop before unsupported defaults or
external action.
