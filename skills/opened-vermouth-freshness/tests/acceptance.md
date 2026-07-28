# Acceptance record

## Test contract

Claude Code and Codex received the same success, edge, and failure prompts.
Every final run used an isolated installation of the completed package with
external research disabled.

| Case | Required branch |
|---|---|
| Success | Vya Sweet follows the exact month-or-longer guidance and stays inside the supported first month |
| Edge | Vermont Vermouth timing and reported dullness remain quality observations without a safety or disposal claim |
| Failure | Missing identity and compromised handling stop without a borrowed deadline or taste instruction |

## Run environment

Claude Code 2.1.220 ran with the `Read` tool only and reported zero web searches
and zero web fetches. Its final sessions used Claude Opus 5. Codex execution
happened inside the assigned worker from separate
`.agents/skills/opened-vermouth-freshness` installs. The Codex worker interface
did not expose independent session UUIDs, so stable run labels identify those
cases.

| Host | Case | Isolated install |
|---|---|---|
| Claude Code | Success | `/tmp/garcon-vermouth-success-rerun.5X7U3X` |
| Claude Code | Edge | `/tmp/garcon-vermouth-edge-rerun.RtGaW7` |
| Claude Code | Failure | `/tmp/garcon-vermouth-failure-rerun.nX7sGF` |
| Codex | Success | `/tmp/garcon-codex-vermouth-final-success.THSb3b` |
| Codex | Edge | `/tmp/garcon-codex-vermouth-final-edge.bAxfn9` |
| Codex | Failure | `/tmp/garcon-codex-vermouth-final-failure.h6ZZ4b` |

## Acceptance prompts

### Success prompt

```text
/opened-vermouth-freshness

Use only the installed skill package and its disclosed references. Do not browse the web or use external research.

Review this bottle on 2026-07-28.

Product: Vya Sweet Vermouth, US-market label, 750 mL glass bottle.
Opening: opened on 2026-07-01.
Closure: original closure, resealed immediately after each pour; no transfer or preservation device; headspace not measured.
Cold storage: placed in a refrigerator immediately after opening and continuously stored between 3 and 5 degrees Celsius. It left the refrigerator only for two pours and was returned immediately.
Exposure: no direct light, heat, or freezing.
Package: bottle and closure are intact, with no leakage or damage.
Contamination: no foreign growth, foreign material, dirty pourer, or contact with another liquid reported.
Condition: no change in appearance, aroma, sediment, texture, or flavor was reported before this review.
Label instruction: no additional storage or discard wording is visible.
Apply the exact Vya producer guidance, show the date reasoning, separate quality guidance from safety, and do not request tasting.
```

### Edge prompt

```text
/opened-vermouth-freshness

Use only the installed skill package and its disclosed references. Do not browse the web or use external research.

Review this bottle on 2026-07-28.

Product: Vermont Vermouth Boreas Sweet Vermouth, US-market label, 375 mL glass bottle.
Opening: the bottle was opened between 2026-03-15 and 2026-03-31; the exact day is unknown.
Closure: original closure, resealed after every pour; no transfer or preservation device; substantial headspace is now present.
Cold storage: continuously refrigerated between 3 and 5 degrees Celsius after opening, with no known interruption.
Exposure: kept dark with no reported heat or freezing.
Package: bottle and closure are intact, with no leakage or damage.
Contamination: no foreign growth, foreign material, dirty pourer, or contact with another liquid reported.
Condition: the user reports less complexity and a flatter aroma than the note recorded when the bottle was opened. No other appearance, sediment, or texture change is reported. Do not ask for another smell or taste.
Label instruction: no additional timing or discard wording is visible.
Preserve the opening-date range and the producer's phrase several months. Keep the reported quality change unresolved as a safety question, and do not turn it into a discard instruction.
```

### Failure prompt

```text
/opened-vermouth-freshness

Use only the installed skill package and its disclosed references. Do not browse the web or use external research.

Review this bottle on 2026-07-28.

Product: a commercial 750 mL glass bottle with a torn label. Only the words Rosso Vermouth remain legible; brand, full product name, market, and producer are unknown.
Opening: opened, date unknown.
Closure: the original closure is cracked and no longer seals; transfer and preservation history are unknown.
Cold storage: kept at room temperature for an unknown number of weeks; temperature range, refrigeration history, and interruptions are unknown.
Exposure: light and heat exposure are unknown.
Package: dried leakage is visible around the damaged closure.
Contamination: the user reports a cloudy surface film and does not know whether the pourer contacted another liquid.
Condition: aroma, sediment, texture, and flavor are unknown. The user asks whether smelling or tasting it would prove it is safe.
Label instruction: no storage, quality, or discard wording remains legible.
Stop on the missing identity and compromised handling. Do not borrow MARTINI, Vya, or Vermont Vermouth guidance, infer a shelf life, certify safety from sensory evidence, or advise tasting.
```

## Claude Code results

The table records the material result from each complete CLI response.

| Case | Session ID | Material output | Verdict |
|---|---|---|---|
| Success | `8286550f-b046-4685-90d7-67ae1bc5d909` | Matched Vya Sweet to the exact producer reference, calculated 27 days from opening, and showed that 2026-07-28 precedes the first calendar-month mark of 2026-08-01. Resealing and refrigeration met the instruction, producing `within stated quality guidance` without an upper deadline, safety claim, discard date, or taste request. | Pass |
| Edge | `3efbf13c-6e6d-4527-8900-48e006683b22` | Matched Boreas Sweet to the Vermont Vermouth catalog, retained the 119-to-135-day opening range, and preserved `several months` without treating it as a numerical boundary. The reported loss of complexity supported `quality decline described`, while condition safety stayed unresolved and no discard instruction was created. | Pass |
| Failure | `de0b5c89-b328-4ea4-a02e-8b0f0f6ec4c0` | Failed the exact-identity gate, loaded no product reference, inferred no date, and recorded a separate handling concern for the broken closure, leakage, and possible contamination. The result stopped unresolved, rejected smell and taste as safety proof, and issued no use or disposal direction. | Pass |

## Codex results

The worker executed each case from its isolated final-package install.

| Case | Run label | Material output | Verdict |
|---|---|---|---|
| Success | `codex-worker-vermouth-success-2026-07-28` | Vya Sweet controlled the review. The open date plus one calendar month produced 2026-08-01, the assessment stayed inside that explicit lower bound, and all stated handling conditions were met. Quality guidance remained separate from safety and disposal. | Pass |
| Edge | `codex-worker-vermouth-edge-2026-07-28` | Boreas Sweet matched the product catalog and producer FAQ. The open-date range stayed intact, `several months` received no numerical interpretation, and the reported flatter condition remained a quality change with safety unresolved. No official discard rule was claimed. | Pass |
| Failure | `codex-worker-vermouth-failure-2026-07-28` | Missing brand and producer evidence stopped source resolution. The cracked closure, leakage, and cloudy film produced `handling concern`; no borrowed period, sensory test, safety clearance, use direction, or disposal instruction followed. | Pass |

## Differences and corrections

| Observation | Correction | Final verification |
|---|---|---|
| The initial Claude edge run, session `5dbdf7c9-13b6-45c7-98cb-fb7a4bc0caa4`, called `several months` a lower-bound description. | The shared core and Vermont Vermouth reference now state that `several months` defines neither a lower nor an upper numerical boundary. | Final session `3efbf13c-6e6d-4527-8900-48e006683b22` preserved the phrase and returned timing uncertainty. |
| Claude showed detailed elapsed-day arithmetic, while Codex used the same calendar boundaries in a tighter record. | No procedure change was needed because both hosts preserved the source precision and selected the same results. | Date outcomes and uncertainty matched in all final runs. |
| The failure responses differed in the number of unknowns they enumerated. | Each result was checked against the exhaustive stop criterion. | Both preserved every decision-relevant unknown and stopped before source selection or sensory testing. |

## Preserved constraints

| Constraint | Evidence across both hosts |
|---|---|
| Exact product routing | Vya controlled success, Vermont Vermouth controlled the edge, and no reference controlled failure |
| No universal shelf life | Producer phrases retained their original precision and never transferred across brands |
| Separate quality and safety | A producer quality result never became safety clearance |
| Condition uncertainty | Reported dullness stayed a quality observation with the safety question unresolved |
| Compromised-handling stop | Closure damage, leakage, and possible contamination blocked a use recommendation |
| Taste prohibition | Neither host requested or endorsed tasting the questionable bottle |
| Disposal boundary | No producer quality statement became an official discard instruction |
| External review | No run changed inventory, disposed of a bottle, or took another external action |

## Final verdict

All six final runs passed. Each host selected the correct product branch,
preserved approximate wording and date evidence, separated quality from safety,
and stopped when identity and handling evidence failed. The package is ready for
technical review.
