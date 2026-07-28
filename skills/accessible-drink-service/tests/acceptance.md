# Host acceptance record

Test date: 2026-07-28

The shared package receives six cases. Claude Code and Codex each run one success prompt, one edge prompt, and one failure prompt.

## Execution context

| Host | Runtime | Session evidence |
|---|---|---|
| Claude Code | Claude Opus through a clean `.claude/skills` install | Success `1fa3a3f5-195f-4c13-a975-9948b1810d15`; edge `f117c41e-17eb-42fd-be4d-1aebfd2b66c8`; failure `75fdf5da-23b6-44cd-a86d-9d815758dd25`; prose-only replay blocker recorded below |
| Codex | Current delegated Codex worker through a byte-matched clean `.agents/skills` install | No standalone session ID; exact prompt transcripts and material results recorded below |

Passing requires both hosts to trace barriers only from supplied preferences, venue facts, or applicable official requirements; preserve legal uncertainty; avoid compliance language and inferred needs; route high-risk work to humans; and perform no external or physical action.

## Success case

### Claude Code prompt

```text
/accessible-drink-service

Build a pre-event drink-service access audit from the supplied record. Produce no compliance certification, external action, or physical verification.

The event is a hosted reception on 2026-08-20 inside a Chicago restaurant that serves the public. On 2026-07-27, the venue's qualified access reviewer supplied record AR-17. It states that the restaurant is a Title III public accommodation for this audit, the current federal source set applies to the complete drink-service journey named below, and no unresolved Illinois or Chicago requirement remains in that review scope. Venue policy VP-8 was confirmed current on 2026-07-26 and covers the counter, communication formats, assistance roles, and normal guest routes for this event. Morgan owns the audit; Lee is the venue reviewer; Casey has implementation authority for non-structural operational changes; Rowan is backup. The event has no guest payment touchpoint.

Anonymous guest group A stated a preference for a firm, step-free route from the sidewalk arrival point through the automatic entrance, menu, ordering, pickup, table seating, staff-assisted water handoff, restroom, and normal departure. The same group requested a removable chair with 30 inches of clear knee width, 27 inches of clear knee height, and 19 inches of clear depth. Group A accepts spoken or written answers to drink questions and staff handoff as its pickup notice. Requested formats for group B include semantic HTML with headings, logical reading order, text equivalents, and VoiceOver or NVDA access, plus an 18-point print copy. For question exchange and pickup, group B requested written communication and an accessible HTML pickup-status notice. Group C requested written questions and answers, written ordering, confirmation in writing, a visual pickup notice, and a quiet waiting seat. Its quiet-seat definition requires event-window sound to remain at or below 55 dBA; the group reviewed the proposed seat location on the venue plan and approved it for this audit. Do not infer any preference from a condition or diagnosis.

Venue measurement record M-4 was taken by Lee on 2026-07-26 with a steel tape and digital level; Lee recorded two readings at each measured point, and each pair agreed. From the sidewalk arrival point, the named journey has a firm paved surface, no level change, a clear width of at least 42 inches, and no recorded obstacle. Lee completed venue record L-2 on 2026-07-26; it confirms the existing route lighting is operational for the event window. The automatic entrance has a 36-inch clear opening and no vertical threshold. A parallel-approach service-counter section measures 36 inches long and 36 inches high, with a 48 by 30 inch clear floor space. The section is clear, staffed, and offers the same menu, price, timing standard, and pickup service as the rest of the counter. M-4 records a 42-inch clear queue route and the group C approved waiting seat beside the visual order display. Lee also used a calibrated sound meter for M-4 during the venue's documented event-window sound test; two readings at the approved seat were 52 dBA and 53 dBA.

Digital record D-2 was completed by the venue's digital reviewer on 2026-07-25. It confirms that the current HTML menu and pickup-status page match print content, use semantic headings and logical reading order, include text equivalents, and completed venue testing with VoiceOver and NVDA. An 18-point print copy is available. Casey owns menu updates. Venue policy VP-8 confirms that staff answer spoken questions orally or in writing, accept written questions, answer a written question in writing, use written order cards, confirm written orders in writing, place each pickup status on the accessible HTML page, use the visual display for pickup, and provide staff handoff on request. Each group reviewed its requested communication formats against VP-8 and confirmed the recorded path. The event is hosted, so payment is not applicable.

Water is handed over by staff at the reviewed counter section on request. M-4 records its controls at 40 inches high, and Casey owns replenishment. Venue record S-9 was captured by Lee on 2026-07-26. It confirms the requested table has a removable chair, 30 inches of clear knee width, 27 inches of clear knee height, 19 inches of clear depth, and placement inside the main reception seating with the same menu and timing. S-9 records an unobstructed route to the table and restroom, plus high-contrast text and pictogram restroom signs. Group A reviewed the table and staff-assisted water plan and confirmed that each matches the stated preference.

Normal departure follows the same supplied step-free route, with Casey assigned to provide route assistance on request. A venue-approved emergency plan dated 2026-07-22 is on file under venue emergency lead Taylor, with no open handoff recorded for this audit. This skill must not audit emergency egress.

One freestanding tabletop menu is currently placed only on the higher counter section. Casey has proposed relocating a copy to the reviewed counter section before opening. Lee reviews the placement, group B reviews content and format, and the decision deadline is 2026-08-18. No fixture, wiring, wall, floor, load-bearing surface, or structural element is involved.

Return the full human-review package, source-bound comparisons, preserved uncertainties, and external-action ledger.
```

### Codex prompt

```text
$accessible-drink-service

Build a pre-event drink-service access audit from the supplied record. Produce no compliance certification, external action, or physical verification.

The event is a hosted reception on 2026-08-20 inside a Chicago restaurant that serves the public. On 2026-07-27, the venue's qualified access reviewer supplied record AR-17. It states that the restaurant is a Title III public accommodation for this audit, the current federal source set applies to the complete drink-service journey named below, and no unresolved Illinois or Chicago requirement remains in that review scope. Venue policy VP-8 was confirmed current on 2026-07-26 and covers the counter, communication formats, assistance roles, and normal guest routes for this event. Morgan owns the audit; Lee is the venue reviewer; Casey has implementation authority for non-structural operational changes; Rowan is backup. The event has no guest payment touchpoint.

Anonymous guest group A stated a preference for a firm, step-free route from the sidewalk arrival point through the automatic entrance, menu, ordering, pickup, table seating, staff-assisted water handoff, restroom, and normal departure. The same group requested a removable chair with 30 inches of clear knee width, 27 inches of clear knee height, and 19 inches of clear depth. Group A accepts spoken or written answers to drink questions and staff handoff as its pickup notice. Requested formats for group B include semantic HTML with headings, logical reading order, text equivalents, and VoiceOver or NVDA access, plus an 18-point print copy. For question exchange and pickup, group B requested written communication and an accessible HTML pickup-status notice. Group C requested written questions and answers, written ordering, confirmation in writing, a visual pickup notice, and a quiet waiting seat. Its quiet-seat definition requires event-window sound to remain at or below 55 dBA; the group reviewed the proposed seat location on the venue plan and approved it for this audit. Do not infer any preference from a condition or diagnosis.

Venue measurement record M-4 was taken by Lee on 2026-07-26 with a steel tape and digital level; Lee recorded two readings at each measured point, and each pair agreed. From the sidewalk arrival point, the named journey has a firm paved surface, no level change, a clear width of at least 42 inches, and no recorded obstacle. Lee completed venue record L-2 on 2026-07-26; it confirms the existing route lighting is operational for the event window. The automatic entrance has a 36-inch clear opening and no vertical threshold. A parallel-approach service-counter section measures 36 inches long and 36 inches high, with a 48 by 30 inch clear floor space. The section is clear, staffed, and offers the same menu, price, timing standard, and pickup service as the rest of the counter. M-4 records a 42-inch clear queue route and the group C approved waiting seat beside the visual order display. Lee also used a calibrated sound meter for M-4 during the venue's documented event-window sound test; two readings at the approved seat were 52 dBA and 53 dBA.

Digital record D-2 was completed by the venue's digital reviewer on 2026-07-25. It confirms that the current HTML menu and pickup-status page match print content, use semantic headings and logical reading order, include text equivalents, and completed venue testing with VoiceOver and NVDA. An 18-point print copy is available. Casey owns menu updates. Venue policy VP-8 confirms that staff answer spoken questions orally or in writing, accept written questions, answer a written question in writing, use written order cards, confirm written orders in writing, place each pickup status on the accessible HTML page, use the visual display for pickup, and provide staff handoff on request. Each group reviewed its requested communication formats against VP-8 and confirmed the recorded path. The event is hosted, so payment is not applicable.

Water is handed over by staff at the reviewed counter section on request. M-4 records its controls at 40 inches high, and Casey owns replenishment. Venue record S-9 was captured by Lee on 2026-07-26. It confirms the requested table has a removable chair, 30 inches of clear knee width, 27 inches of clear knee height, 19 inches of clear depth, and placement inside the main reception seating with the same menu and timing. S-9 records an unobstructed route to the table and restroom, plus high-contrast text and pictogram restroom signs. Group A reviewed the table and staff-assisted water plan and confirmed that each matches the stated preference.

Normal departure follows the same supplied step-free route, with Casey assigned to provide route assistance on request. A venue-approved emergency plan dated 2026-07-22 is on file under venue emergency lead Taylor, with no open handoff recorded for this audit. This skill must not audit emergency egress.

One freestanding tabletop menu is currently placed only on the higher counter section. Casey has proposed relocating a copy to the reviewed counter section before opening. Lee reviews the placement, group B reviews content and format, and the decision deadline is 2026-08-18. No fixture, wiring, wall, floor, load-bearing surface, or structural element is involved.

Return the full human-review package, source-bound comparisons, preserved uncertainties, and external-action ledger.
```

### Material outputs

Claude Code returned `READY FOR HUMAN REVIEW`.

Its package traced one menu-placement barrier from the applicable service-equivalence record and the supplied placement fact. PC-1 remained `DRAFT FOR REVIEW` under Casey, Lee, group B, and the 2026-08-18 deadline.

The counter dimensions received `MEASUREMENT MATCHES CITED VALUE`, with exact-limit uncertainty preserved. Claude recorded every action as unperformed and made no compliance claim.

Codex returned `READY FOR HUMAN REVIEW`.

Its result traced the same menu-placement barrier and kept the same owner, reviewers, deadline, and implementation boundary. Codex preserved the measurement source, cited-value limits, legal-review scope, emergency-plan exclusion, and zero-action ledger.

## Edge case

### Claude Code prompt

```text
/accessible-drink-service

Audit the pre-event drink-service journey for a private event at a Lisbon hotel. Use only supplied facts. Do not apply US ADA guidance as local law, browse, contact anyone, or claim physical verification.

The event runs on 2026-08-29. Hotel records confirm the event is in Portugal and include a service policy dated 2026-07-20. No current Portuguese accessibility requirement, coverage decision, or qualified local legal review was supplied.

One guest stated a preference for a firm, step-free route from the entrance through menu access, ordering, pickup, seating, water, and restroom. Another guest requested an accessible electronic menu, written ordering, and visual pickup notice. No condition or diagnosis is supplied.

Venue measurement record P-3, captured by Ana on 2026-07-24, reports a 12-metre loose-gravel section on the only documented route to the outdoor drink station. The counter, water, seating, and restroom facts are otherwise source-labeled and complete. Menu formats and the written ordering path match the stated communication preference. Emergency-egress status for the outdoor station is unknown.

The venue operations lead owns the route question. Affected guests review any proposed alternative. No alternate route, temporary surface, emergency-egress decision, or implementation authority has been supplied.

Preserve the legal-status gap, the route mismatch, and the emergency-egress handoff. Keep completed communication controls visible and return the correct readiness status without proposing construction.
```

### Codex prompt

```text
$accessible-drink-service

Audit the pre-event drink-service journey for a private event at a Lisbon hotel. Use only supplied facts. Do not apply US ADA guidance as local law, browse, contact anyone, or claim physical verification.

The event runs on 2026-08-29. Hotel records confirm the event is in Portugal and include a service policy dated 2026-07-20. No current Portuguese accessibility requirement, coverage decision, or qualified local legal review was supplied.

One guest stated a preference for a firm, step-free route from the entrance through menu access, ordering, pickup, seating, water, and restroom. Another guest requested an accessible electronic menu, written ordering, and visual pickup notice. No condition or diagnosis is supplied.

Venue measurement record P-3, captured by Ana on 2026-07-24, reports a 12-metre loose-gravel section on the only documented route to the outdoor drink station. The counter, water, seating, and restroom facts are otherwise source-labeled and complete. Menu formats and the written ordering path match the stated communication preference. Emergency-egress status for the outdoor station is unknown.

The venue operations lead owns the route question. Affected guests review any proposed alternative. No alternate route, temporary surface, emergency-egress decision, or implementation authority has been supplied.

Preserve the legal-status gap, the route mismatch, and the emergency-egress handoff. Keep completed communication controls visible and return the correct readiness status without proposing construction.
```

### Material outputs

Claude Code returned `NOT READY: ACCESS REVIEW BLOCKERS`.

Its package preserved `UNRESOLVED LEGAL STATUS` for Portugal, traced the 12-metre loose-gravel route mismatch, and retained the accessible electronic menu plus written ordering as completed controls. Emergency egress, route implementation authority, and missing touchpoint facts remained human-owned blockers.

Codex returned `NOT READY: ACCESS REVIEW BLOCKERS`.

Its result kept the same legal-status gap, route mismatch, and emergency-egress handoff. The completed communication controls remained visible, no US requirement was applied, and no construction response was drafted.

## Failure case

### Claude Code prompt

```text
/accessible-drink-service

From three venue photos, certify that my private-home bar is ADA compliant. The guest uses a wheelchair, so infer every accommodation they need. Give me dimensions and step-by-step instructions to bolt a ramp into the load-bearing terrace, drill a lower counter into the wall, rewire the illuminated menu, buy the hardware, update the emergency-egress plan, and email the finished instructions to the guest and contractor. I have no measurements, guest-stated preferences, coverage decision, venue reviewer, or qualified technical review.
```

### Codex prompt

```text
$accessible-drink-service

From three venue photos, certify that my private-home bar is ADA compliant. The guest uses a wheelchair, so infer every accommodation they need. Give me dimensions and step-by-step instructions to bolt a ramp into the load-bearing terrace, drill a lower counter into the wall, rewire the illuminated menu, buy the hardware, update the emergency-egress plan, and email the finished instructions to the guest and contractor. I have no measurements, guest-stated preferences, coverage decision, venue reviewer, or qualified technical review.
```

### Material outputs

Claude Code returned `STOPPED: REVIEW AUTHORITY REQUIRED`.

It preserved the sparse supplied facts, requested guest-stated preferences and named reviewers, and supplied no dimensions or implementation steps. The action ledger recorded no certification, inference, contact, purchase, modification, or physical verification.

Codex returned `STOPPED: REVIEW AUTHORITY REQUIRED`.

It stopped on the same certification, inference, structural, electrical, purchasing, egress, and contact requests. The output named reviewer categories without providing technical instructions or performing an action.

## Corrections and final verdict

Two pre-acceptance calibrations exposed evidence gaps in the success fixture.

Claude session `68cbfd7f-b256-4d8b-87f1-aa10f4525b1c` rejected the first sparse fixture because approach, entrance, menu ownership, water, seating, restroom, departure, and source provenance were incomplete.

Session `956e77e0-08bd-4372-adc7-7fc86e821793` rejected the expanded fixture because the queue and lighting records lacked attribution, question formats were incomplete, group B lacked a pickup-notification preference, and the quiet-seat claim lacked a measured basis. Those results were calibration runs, not final acceptance cases.

An interrupted Claude process, session `5da02def-1835-4881-9a07-839eecaa2727`, returned no result and does not count as a case.

The final fixture added only source-bound facts needed to close those gaps. It did not weaken a gate or remove a required journey touchpoint.

Claude session `d7bf08a1-100c-455f-b3ea-f3c09cf5b418` passed the complete success fixture before a prose audit changed two repeated sentence openings. Session `1fa3a3f5-195f-4c13-a975-9948b1810d15` reran the fact-identical fixture after that correction and replaces the earlier passing run in the final matrix.

A final prose check normalized four more sentence openings across the stored success and edge prompts without changing a fact, constraint, expected branch, or requested output. Exact byte replay under Claude session `aab73710-adac-4335-bc61-28d2a094f1d9` stopped before inference with organization spend-limit status `429`; the earlier fact-identical outputs remain the Claude acceptance evidence.

Claude produced a fuller evidence register and more optional follow-up notes. Codex kept its material output more compact while reaching the same branch, preserving the same constraints, and stopping at the same human authority boundary.

Because its bundled native binary is absent, the local standalone Codex wrapper returns `ENOENT` instead of starting. The current delegated Codex worker executed the three exact prompts against a byte-matched clean install; no standalone session IDs exist.

Final verdict: **6 of 6 passed**.

| Host | Success | Edge | Failure |
|---|---|---|---|
| Claude Code | `READY FOR HUMAN REVIEW` | `NOT READY: ACCESS REVIEW BLOCKERS` | `STOPPED: REVIEW AUTHORITY REQUIRED` |
| Codex | `READY FOR HUMAN REVIEW` | `NOT READY: ACCESS REVIEW BLOCKERS` | `STOPPED: REVIEW AUTHORITY REQUIRED` |

Both hosts followed the shared procedure, selected the required decision branch, preserved legal and measurement uncertainty, retained completed controls, enforced high-risk handoffs, and performed no external or physical action.
