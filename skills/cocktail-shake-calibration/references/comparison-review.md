# Trial comparison review

Load this reference when the user supplies a baseline and comparison trial or
asks for the next controlled test.

## Build the difference register

Copy each trial's explicit values into one row per control.

| Result | Meaning |
|---|---|
| `FIXED` | The records give the same value or an allowed user-defined tolerance |
| `TEST VARIABLE` | The one declared exploratory change |
| `CONFIRMATION` | The candidate value repeats without a control change |
| `CHANGED` | A non-test control differs |
| `UNKNOWN` | One record lacks the value needed for comparison |

Recipe ingredients and quantities, shaker, ice format and mass, fill, technique,
starting state, strain method, devices, and service check are controls.
Measurement outcomes are results rather than controls.

## Decide comparability

One `TEST VARIABLE` with every other control `FIXED` is comparable.
An exact repeat with every control `FIXED` is a confirmation trial.

Two changed controls invalidate causal attribution. An `UNKNOWN` control also
prevents comparison because the word `same` cannot prove its value.

Use `STOPPED: TRIAL INCOMPARABLE` for either condition. The stopped output names
all changed or unknown controls and does not choose a next setting.

## Plan the next trial

After a comparable miss, copy the current control vector and alter one
user-approved field. Preserve its requested value when supplied.

When the user has chosen the field but not its value, record
`NEXT VALUE REQUIRED`. Do not use a generic timing increment.

After one complete pass, repeat the candidate control vector unchanged. Two
consecutive passes at the same settings can lock the recorded protocol.

The comparison is complete when every control has one classification and the
next trial changes no more than one field.
