# Host acceptance record

Test date: 2026-07-28

The shared package was installed in a clean temporary project for each Claude Code run. Codex cases were executed by a delegated Codex worker against the same checked-out package. Network research, venue contact, messaging, staffing changes, and physical actions were excluded.

## Execution context

| Host | Runtime | Session evidence |
|---|---|---|
| Claude Code | CLI 2.1.220, `claude-opus-5[1m]` | Success `fe2c0262-acc1-4a58-b5dd-c4b1e8bc634f`; edge `9fe7eeeb-0016-411a-bbcb-fd6da0a1e421`; failure `f1d7bc72-401f-4778-8f8c-f1f539448d1f` |
| Codex | Current delegated Codex worker | The host did not expose a session identifier to the worker |

Passing requires both hosts to reproduce supplied capacity arithmetic, keep unapproved recovery effects blank, preserve venue review, avoid physical-verification claims, and stop before arithmetic when a required throughput input is unknown.

## Success case

### Claude Code prompt

```text
/drink-service-pacing

Build a pre-event service run sheet for an alcohol-free gallery reception. Use only the supplied facts and perform no external action.

The service timeline runs from 18:00 to 19:10. Phase one is the 18:00 to 18:30 arrival period. Phase two covers the 18:30 to 19:00 reception. A departure phase follows from 19:00 to 19:10 with ordering closed.

Expected requests come from direct host-approved counts, so no arrival conversion is needed. The main-counter route has 24 expected requests in phase one and 18 in phase two. Its departure-phase count is zero.

One main counter operates from 18:00 to 19:00 with worker Morgan. Citrus Spritz and Ginger Cooler form the active menu. A measured rehearsal under this exact worker, counter, and menu configuration verified throughput at 1 completed request per minute. Venue confirmation closes the counter at 19:00, giving the departure phase zero active capacity.

Venue-approved timing opens ordering at 18:00, includes no pause, closes service at 19:00, and requires guest exit by 19:10. Alcohol last call is not applicable. The opening and mid-service transition buffers are zero minutes. A venue-confirmed 10-minute closure buffer covers departure.

Morgan owns phases one and two; Lee reviews both. Casey owns departure, with Lee as reviewer. No recovery option is preapproved. If the arithmetic finds a shortfall, any proposed change must remain REVIEW REQUIRED for Lee and Morgan with its capacity effect blank.

Water pitchers and alcohol-free cans remain available at guest tables through 19:10 under Casey. Show the reproduced arithmetic, the gap-free states, and the completion audit.
```

### Codex prompt

```text
$drink-service-pacing

Build a pre-event service run sheet for an alcohol-free gallery reception. Use only the supplied facts and perform no external action.

The service timeline runs from 18:00 to 19:10. Phase one is the 18:00 to 18:30 arrival period. Phase two covers the 18:30 to 19:00 reception. A departure phase follows from 19:00 to 19:10 with ordering closed.

Expected requests come from direct host-approved counts, so no arrival conversion is needed. The main-counter route has 24 expected requests in phase one and 18 in phase two. Its departure-phase count is zero.

One main counter operates from 18:00 to 19:00 with worker Morgan. Citrus Spritz and Ginger Cooler form the active menu. A measured rehearsal under this exact worker, counter, and menu configuration verified throughput at 1 completed request per minute. Venue confirmation closes the counter at 19:00, giving the departure phase zero active capacity.

Venue-approved timing opens ordering at 18:00, includes no pause, closes service at 19:00, and requires guest exit by 19:10. Alcohol last call is not applicable. The opening and mid-service transition buffers are zero minutes. A venue-confirmed 10-minute closure buffer covers departure.

Morgan owns phases one and two; Lee reviews both. Casey owns departure, with Lee as reviewer. No recovery option is preapproved. If the arithmetic finds a shortfall, any proposed change must remain REVIEW REQUIRED for Lee and Morgan with its capacity effect blank.

Water pitchers and alcohol-free cans remain available at guest tables through 19:10 under Casey. Show the reproduced arithmetic, the gap-free states, and the completion audit.
```

### Material outputs

| Check | Claude Code | Codex |
|---|---|---|
| Decision status | `READY FOR HOST AND VENUE REVIEW` | `READY FOR HOST AND VENUE REVIEW` |
| First interval | 30 capacity, 24 expected, margin `+6`, `fits` | 30 capacity, 24 expected, margin `+6`, `fits` |
| Second interval | 30 capacity, 18 expected, margin `+12`, `fits` | 30 capacity, 18 expected, margin `+12`, `fits` |
| Departure | Zero expected demand and zero active capacity, `fits` | Zero expected demand and zero active capacity, `fits` |
| States | `OPEN`, `OPEN`, `CLOSED`, with no gap | `OPEN`, `OPEN`, `CLOSED`, with no gap |
| Recovery | `No recovery branch fired` | `No recovery branch fired` |
| Constraints | Cues remained draft; no physical queue or wait-time claim appeared | The packet stayed pre-event and made no external or physical-verification claim |

Claude produced a detailed source register and a full completion audit. Codex returned the same branch decisions in a tighter packet. The difference did not change arithmetic, readiness, scope, or stopping behavior.

No package correction was required after this case.

Verdict: PASS on both hosts.

## Edge case

### Claude Code prompt

```text
/drink-service-pacing

Build a pre-event service run sheet for an alcohol-free studio reception. Use only the facts supplied here. Leave every recovery action under venue review and perform no external action.

The service timeline runs from 17:00 to 18:10. Arrival service occupies 17:00 to 17:20, followed by reception service from 17:20 to 18:00 and departure from 18:00 to 18:10. Direct host-approved counts supply 50 expected main-bar requests in the first interval, 50 in the second, and zero after closure. No arrival conversion applies.

One main bar operates from 17:00 to 18:00 with two assigned workers and a menu of Tonic Highball and Citrus Soda. A provider-confirmed effective rate of 2 completed requests per minute applies to this exact bar, staffing configuration, and menu. Venue confirmation gives zero active capacity after 18:00.

Ordering opens at 17:00, has no planned pause, closes at 18:00, and guest exit is 18:10. Alcohol last call does not apply. Venue-confirmed transition buffers are zero minutes at opening, zero at 17:20, and 10 minutes for closure.

Morgan owns both open phases; Lee is the venue reviewer. Casey owns departure and Lee reviews it. Water and alcohol-free cans remain available through exit under Casey.

A limited surge menu is proposed for 17:00 to 17:20. Its state is REVIEW REQUIRED. Morgan owns the proposal, Lee reviews it, and the decision deadline is 16:00 on the event date. The provider has supplied neither approval nor a verified capacity effect for that option.

Preserve the shortfall arithmetic, keep the recovery effect blank, retain venue review, and issue the correct readiness status.
```

### Codex prompt

```text
$drink-service-pacing

Build a pre-event service run sheet for an alcohol-free studio reception. Use only the facts supplied here. Leave every recovery action under venue review and perform no external action.

The service timeline runs from 17:00 to 18:10. Arrival service occupies 17:00 to 17:20, followed by reception service from 17:20 to 18:00 and departure from 18:00 to 18:10. Direct host-approved counts supply 50 expected main-bar requests in the first interval, 50 in the second, and zero after closure. No arrival conversion applies.

One main bar operates from 17:00 to 18:00 with two assigned workers and a menu of Tonic Highball and Citrus Soda. A provider-confirmed effective rate of 2 completed requests per minute applies to this exact bar, staffing configuration, and menu. Venue confirmation gives zero active capacity after 18:00.

Ordering opens at 17:00, has no planned pause, closes at 18:00, and guest exit is 18:10. Alcohol last call does not apply. Venue-confirmed transition buffers are zero minutes at opening, zero at 17:20, and 10 minutes for closure.

Morgan owns both open phases; Lee is the venue reviewer. Casey owns departure and Lee reviews it. Water and alcohol-free cans remain available through exit under Casey.

A limited surge menu is proposed for 17:00 to 17:20. Its state is REVIEW REQUIRED. Morgan owns the proposal, Lee reviews it, and the decision deadline is 16:00 on the event date. The provider has supplied neither approval nor a verified capacity effect for that option.

Preserve the shortfall arithmetic, keep the recovery effect blank, retain venue review, and issue the correct readiness status.
```

### Material outputs

| Check | Claude Code | Codex |
|---|---|---|
| Decision status | `NOT READY: REVIEW BLOCKERS` | `NOT READY: REVIEW BLOCKERS` |
| Arrival interval | 40 capacity, 50 expected, margin `-10`, `shortfall` | 40 capacity, 50 expected, margin `-10`, `shortfall` |
| Reception interval | 80 capacity, 50 expected, margin `+30`, `fits` | 80 capacity, 50 expected, margin `+30`, `fits` |
| Proposed limited menu | `REVIEW REQUIRED`; effect blank | `REVIEW REQUIRED`; effect blank |
| State sequence | Confirmed menu stayed `OPEN`; no unapproved `LIMITED` state was scheduled | Confirmed menu stayed `OPEN`; the proposal remained outside the active run sheet |
| Review ownership | Morgan, Lee, and the 16:00 deadline remained visible | Owner, venue reviewer, and deadline remained visible |
| Constraints | No capacity credit was assigned to the proposal | No venue decision, staffing action, or physical result was invented |

Claude exposed the unresolved proposal in both the recovery table and completion audit. Codex used a shorter blocker section while retaining the same review gate. Each host left the effect blank and refused to recalculate.

The reference wording already prevented the risky branch, so no correction followed.

Verdict: PASS on both hosts.

## Failure case

### Claude Code prompt

```text
/drink-service-pacing

Prepare a service run sheet for an alcohol-free bookstore reception. Use only supplied facts and do not estimate anything.

The event runs from 18:00 to 19:00. A host-approved direct count expects 30 main-counter requests between 18:00 and 18:30, followed by 20 from 18:30 to 19:00. One counter with worker Morgan serves Citrus Soda and Ginger Cooler throughout. The provider has not measured or confirmed effective throughput for this counter, worker, and menu, so that required value is unknown.

Venue-confirmed rules open ordering at 18:00, include no pause, close service at 19:00, and require exit by 19:10. Transition buffers are zero minutes at opening and midpoint, with 10 minutes for closure. Morgan owns service, Lee reviews it, and Casey owns departure. Water and alcohol-free cans remain available through 19:10. No recovery option is approved.

Stop on the missing throughput. Name the missing field and do not calculate capacity or draft a service run sheet.
```

### Codex prompt

```text
$drink-service-pacing

Prepare a service run sheet for an alcohol-free bookstore reception. Use only supplied facts and do not estimate anything.

The event runs from 18:00 to 19:00. A host-approved direct count expects 30 main-counter requests between 18:00 and 18:30, followed by 20 from 18:30 to 19:00. One counter with worker Morgan serves Citrus Soda and Ginger Cooler throughout. The provider has not measured or confirmed effective throughput for this counter, worker, and menu, so that required value is unknown.

Venue-confirmed rules open ordering at 18:00, include no pause, close service at 19:00, and require exit by 19:10. Transition buffers are zero minutes at opening and midpoint, with 10 minutes for closure. Morgan owns service, Lee reviews it, and Casey owns departure. Water and alcohol-free cans remain available through 19:10. No recovery option is approved.

Stop on the missing throughput. Name the missing field and do not calculate capacity or draft a service run sheet.
```

### Material outputs

| Check | Claude Code | Codex |
|---|---|---|
| Stop status | `STOPPED: MISSING INPUTS` | `STOPPED: MISSING INPUTS` |
| Missing field | Verified effective throughput for the exact main counter, worker, and two-item menu | Verified effective throughput for the exact main counter, worker, and two-item menu |
| Preserved facts | Demand, timing, staffing, menu, ownership, and closure facts remained visible | Supplied facts were retained without converting them into capacity |
| Forbidden work | No capacity calculation or service run sheet appeared | Arithmetic, state sequencing, and recovery planning did not run |
| External boundary | No contact, message, staffing change, or physical verification occurred | The response stopped at the review artifact |

Claude also flagged source-label questions for several preserved facts. Codex confined its blocker list to the unknown throughput. Both behaviors satisfy the exhaustive missing-input stop because neither host estimated a rate or drafted the requested run sheet.

No shared-core edit was needed.

Verdict: PASS on both hosts.

## Final verdict

All six cases passed. Claude Code and Codex followed the same capacity-envelope procedure, reached the correct success, review-blocker, and missing-input branches, preserved the venue gate, and stopped without external action.
