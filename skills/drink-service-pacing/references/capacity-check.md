# Capacity check

Load this reference only after every required input in `SKILL.md` is present.

## Units

An expected request is one completed drink-service order, not one guest and not one drink consumed.

Effective throughput is the number of completed requests a stated service point can handle per minute under the supplied staffing and active menu. A rate from another menu, staffing level, station, or event remains unusable until the venue or provider confirms its relevance.

Guest arrivals never become expected requests without a host-approved or venue-approved conversion.

## Segment the event

Start a new interval whenever one of these conditions changes.

- Expected requests shift to another time window or service route.
- A service point opens, closes, or pauses.
- Staffing or worker allocation changes.
- The active menu changes.
- Verified throughput changes.
- A transition buffer begins.

Route-specific demand stays with its route. Pool two routes only when the venue confirms that guests can use either route and supplies a combined effective throughput.

## Calculate the envelope

Use station-level throughput whenever it is available.

`interval capacity = verified completed requests per minute × active minutes`

`capacity margin = interval capacity - expected requests`

A nonnegative margin is `fits`. Negative results are `shortfall`.

Per-worker arithmetic is allowed only when the source rate is explicitly measured per worker under the same menu and station conditions.

`interval capacity = verified per-worker rate × assigned workers × active minutes`

Per-item build times do not establish blended station throughput by themselves. Require a verified worker allocation and an approved order mix before combining item-level rates.

## Handle ranges

When demand or throughput is supplied as a range, keep both bounds.

- `fits` requires highest expected demand to stay at or below lowest verified capacity.
- `shortfall` requires lowest expected demand to exceed highest verified capacity.
- Overlapping ranges are `uncertain` and remain a review blocker.

## Interpret without overclaiming

A negative margin measures unserved requests inside the planning interval. It does not measure the physical queue, wait time, abandonment, intoxication, or guest satisfaction.

Do not invent a bartender-to-guest ratio, acceptable queue length, wait-time threshold, or demand-per-arrival rule.

The check is complete when every interval and route has reproduced arithmetic, a source label for each operand, and one supported status.
