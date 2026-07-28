# Observation review

Load this reference only when the user supplies a physical trial or asks to
review one.

## Preserve the trial

Keep the drink, recipe, ice source, ice condition, selected mass, vessel,
freezer state, service interval, and supplied method setting together as one
trial record.

For a shaken or stirred drink, the user's duration, rate, or endpoint stays
fixed. A request to change it routes to the matching calibration skill.

## Classify the evidence

| Label | Meaning |
|---|---|
| `REPORTED` | The user directly observed the result |
| `MEASURED` | The user supplied a value from a scale, thermometer, timer, or volume measure |
| `CALCULATED` | Arithmetic derived from supplied measurements |
| `NOT OBSERVED` | The trial did not cover the field |
| `CONFLICTING` | Two reported trials disagree under materially similar conditions |

Do not promote a prediction, editorial rule, or host inference to `REPORTED`.

## Review mixing observations

Record vessel fit, initial surface condition, breakage, fragments retained or
dumped, and any measured pre-mix and post-mix values the user provides.

When a measured result falls outside the user's existing target, report the
variance and hand off timing or technique changes. The ice plan can compare ice
candidates only when the user held the other trial conditions fixed.

## Review serving observations

Record initial fit, cracking, aroma pickup, texture, visible melt, and the
user's assessment at the declared service interval.

A trial from another glass, ice source, serving time, or freezer state remains
context rather than direct validation. Mark the changed condition.

## Close the observation register

List every material field with its evidence label and source. Conflicting
results remain unresolved until the user repeats a controlled comparison.

The review is complete when no physical result is presented as host-observed
and every absent result is marked `NOT OBSERVED`.
