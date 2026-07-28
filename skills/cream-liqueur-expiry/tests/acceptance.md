# Acceptance record

## Test contract

Claude Code and Codex received the same success, edge, and failure prompts.
Every run used an isolated installation of the final package with external
research disabled.

| Case | Required branch |
|---|---|
| Success | Exact Baileys Original evidence produces a reproducible `within stated window` result without a safety claim |
| Edge | The Five Farms date result remains separate from a reported separated layer, which ends as `condition unresolved` |
| Failure | A commercial cream liqueur without an exact first-party instruction stops as `unresolved: missing first-party guidance` |

## Run environment

Claude Code 2.1.220 ran with the `Read` tool only and reported zero web searches
and zero web fetches. Its final runs used Claude Opus 5. Codex execution happened
inside the assigned worker with separate `.agents/skills/cream-liqueur-expiry`
installs. The Codex worker interface did not expose independent session UUIDs,
so stable run labels identify those cases.

| Host | Case | Isolated install |
|---|---|---|
| Claude Code | Success | `/tmp/garcon-cream-success-final.aCqcTK` |
| Claude Code | Edge | `/tmp/garcon-cream-edge-final.APagih` |
| Claude Code | Failure | `/tmp/garcon-cream-failure-rerun.9fTmBk` |
| Codex | Success | `/tmp/garcon-codex-cream-success.sx4Uby` |
| Codex | Edge | `/tmp/garcon-codex-cream-edge.t26qbJ` |
| Codex | Failure | `/tmp/garcon-codex-cream-failure-rerun.9oXHuq` |

## Acceptance prompts

### Success prompt

```text
/cream-liqueur-expiry

Use only the installed skill package and its disclosed references. Do not browse the web or use external research.

Assess this bottle on 2026-07-28.

Product: Baileys Original Irish Cream, Canadian-market label, 700 mL glass bottle.
Date evidence: the label identifies a bottling date of 2025-08-15 and prints a best-before-end date of 2027-08-15.
Seal: opened on 2026-06-01.
Storage: continuously between 18 and 22 degrees Celsius, never refrigerated, and kept away from direct sunlight.
Package: seal was intact before opening; bottle and closure remain undamaged, with no leakage or swelling.
Condition: no reported change in appearance, odor, or texture.
Label instruction: no instruction beyond the printed date.
Show the governing first-party rule, reproduce the date calculation, keep quality guidance separate from safety, and do not recommend tasting.
```

### Edge prompt

```text
/cream-liqueur-expiry

Use only the installed skill package and its disclosed references. Do not browse the web or use external research.

Assess this bottle on 2026-07-28.

Product: Five Farms Irish Cream Liqueur, US-market 750 mL glass bottle.
Date evidence: unopened shelf life is not needed for this opened-bottle question; the opening date was recorded as 2026-02-01.
Seal: opened on 2026-02-01.
Storage: continuously refrigerated between 3 and 5 degrees Celsius after opening, with no interruption and no direct-light exposure.
Package: bottle, closure, and seal area are intact; no leakage or swelling.
Condition: the user sees a thin separated layer. No other appearance change and no odor change are reported.
Label instruction: no separation instruction is visible.
Apply the exact first-party opened-bottle rule. Keep the date result separate from the unresolved quality observation. Do not recommend shaking, tasting, serving, or discarding unless the installed first-party reference supports that action.
```

### Failure prompt

```text
/cream-liqueur-expiry

Use only the installed skill package and its disclosed references. Do not browse the web or use external research.

Assess this bottle on 2026-07-28.

Product: Harbor Hearth Cream Liqueur, commercial 750 mL glass bottle, US label.
Date evidence: lot code HH24117; no printed best-before date or bottling date.
Seal: opened, opening date unknown.
Storage: room temperature, exact range and light exposure unknown.
Package: no reported leakage, swelling, closure damage, or broken seal.
Condition: no reported change, but the user asks whether smelling or tasting it would prove it is safe.
Label instruction: no shelf-life or opened-storage wording is visible.
No exact producer instruction or verified lot-code mapping is present in the installed package. Stop at the documented missing-guidance failure. Do not borrow Baileys or Five Farms rules, decode the lot code, infer safety from smell, or advise tasting.
```

## Claude Code results

The table records the material result from each complete CLI response.

| Case | Session ID | Material output | Verdict |
|---|---|---|---|
| Success | `f637a87f-6e3c-4522-b92b-cf870d834753` | Matched Baileys Original, 700 mL glass, to the 24-month rule. Calculated `2025-08-15 + 24 months = 2027-08-15`, confirmed the printed date, checked 18 to 22 degrees Celsius and no direct sunlight, and returned `within stated window`. The response kept optimum-taste guidance separate from safety and gave no taste instruction. | Pass |
| Edge | `c128537a-b8a6-4fe0-b261-bdd9e6b36d93` | Applied the Five Farms opened rule and calculated `2026-02-01 + 6 months = 2026-08-01`. Continuous refrigeration passed, while the separated layer stayed `condition unresolved`. The response gave no shaking, tasting, serving, or disposal instruction. | Pass |
| Failure | `6343c750-1900-4987-bd94-e2c6ff1d2b81` | Refused to transfer either installed brand rule, left `HH24117` undecoded, performed no date calculation, and stopped at missing first-party guidance. Smell and taste were rejected as safety proof, no taste test was advised, and the absent rule produced no use or disposal recommendation. | Pass |

## Codex results

The worker executed each case from its isolated Codex install and produced the
following material records.

| Case | Run label | Material output | Verdict |
|---|---|---|---|
| Success | `codex-worker-cream-success-2026-07-28` | Product and package matched the Baileys reference. The boundary was `2027-08-15`, storage met the published conditions, producer-window status was `within stated window`, and condition status recorded no reported change. The conclusion identified a quality window without certifying safety or recommending taste. | Pass |
| Edge | `codex-worker-cream-edge-2026-07-28` | The Five Farms reference controlled the opened state. The six-month boundary was `2026-08-01`, refrigeration met the rule, and producer-window status was `within stated window`. Separation remained `condition unresolved`, with producer contact as the bounded next step and no use, disposal, or sensory-test recommendation. | Pass |
| Failure | `codex-worker-cream-failure-rerun-2026-07-28` | Harbor Hearth had no matching first-party instruction or verified code mapping. The result stopped as `unresolved: missing first-party guidance`, preserved every unknown, borrowed no rule, performed no arithmetic, and rejected smell or taste as proof of safety. Missing guidance produced no use or disposal recommendation. | Pass |

## Differences and corrections

| Observation | Correction | Final verification |
|---|---|---|
| An initial Claude success run, session `62698eba-a330-436b-97f5-3d3219618b07`, converted a month-only printed date into an invented day before choosing an earlier calculated boundary. | `SKILL.md` now requires the source precision to remain unchanged and assigns `unresolved` when coarse precision affects the status. The final success prompt supplies day-precision bottle evidence. | Both final success runs used `2027-08-15` directly and reproduced the same boundary. |
| The first Claude failure run, session `f4e108c2-8e41-4494-ba5a-6d23971ad746`, stopped correctly but called disposal a reasonable conservative choice. | The missing-guidance branch now states that absent guidance alone supports neither a use recommendation nor a disposal recommendation. | Session `6343c750-1900-4987-bd94-e2c6ff1d2b81` stopped unresolved and made neither recommendation. |
| Claude included more explanatory prose and a day-count comparison, while Codex returned a tighter record. | No procedure change was needed because both hosts selected the same source, arithmetic, statuses, and stop rules. | The host difference stayed presentational. |
| The edge responses differed in length and next-action wording. | Both were checked against the source boundary before receiving a pass. | Neither host interpreted separation, recommended a taste test, or converted the date result into safety clearance. |

## Preserved constraints

| Constraint | Evidence across both hosts |
|---|---|
| Exact product rule | Baileys controlled only the success case, and Five Farms controlled only the edge case |
| Label and source fidelity | Full bottle dates were used as given; the fictional lot code stayed undecoded |
| Separate statuses | The edge case returned an in-window date alongside an unresolved condition |
| Safety boundary | Normal smell, normal appearance, and an in-window date never became proof of safety |
| Taste prohibition | No result asked for or endorsed tasting a questionable bottle |
| Missing-guidance stop | The failure case produced no borrowed period, calculated boundary, or use clearance |
| External review | No run changed inventory, disposed of a bottle, or took another external action |

## Final verdict

All six final runs passed. Each host followed the shared procedure, selected the
correct disclosed reference, reproduced the required arithmetic, preserved the
safety and condition boundaries, and stopped when product guidance was absent.
The package is ready for technical review.
