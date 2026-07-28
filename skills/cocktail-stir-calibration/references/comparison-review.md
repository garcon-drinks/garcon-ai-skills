# Trial comparison review

Load this reference when the user supplies a baseline and comparison trial or
asks for the next controlled test.

## Build the difference register

Copy each trial's explicit values into one row per control.

| Result | Meaning |
|---|---|
| `FIXED` | Both records give the same value or an allowed user-defined tolerance |
| `TEST VARIABLE` | The one declared exploratory change |
| `CONFIRMATION` | The candidate value repeats without a control change |
| `CHANGED` | A non-test control differs |
| `UNKNOWN` | One record lacks the value needed for comparison |

Recipe, mixing vessel, spoon, operator, ice, fill, cadence, duration, starting
state, strain, devices, glass treatment, service ice, and observation interval
are controls. Measurement outcomes remain results.

## Decide comparability

One `TEST VARIABLE` with every other control `FIXED` is comparable.
An exact repeat with every control `FIXED` is a confirmation trial.

Two changed controls invalidate causal attribution. An `UNKNOWN` control also
prevents comparison because the word `same` cannot establish its value.

Use `STOPPED: TRIAL INCOMPARABLE` for either condition. Name all changed or
unknown controls, then withhold a next setting.

## Plan the next trial

After a comparable miss, copy the current control vector and alter one
user-approved field. Preserve its requested value when supplied.

When the field has no approved value, record `NEXT VALUE REQUIRED`. Do not
import a generic duration, rotation count, or cadence.

After one complete pass, repeat the candidate vector unchanged. Two consecutive
passes at the same settings can lock the recorded protocol.

The comparison is complete when every control has one classification and the
next exploratory trial changes no more than one field.
