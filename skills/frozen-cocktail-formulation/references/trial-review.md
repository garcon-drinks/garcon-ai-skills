# Trial review

Read this reference when one or more performed frozen-drink trials are supplied.

## Comparison register

Create one row per trial and compare every field in the frozen trial vector.
Classify each field as unchanged, the declared test variable, or a conflict.

An exploratory comparison passes when exactly one field is the declared test
variable and every other field is unchanged. A confirmation passes comparison
only when the complete candidate vector repeats without a change.

Two changed fields, an undeclared difference, or an unknown control produces
`STOPPED: TRIAL INCOMPARABLE`.

## Numeric register

Preserve the user's measurement precision for input mass, load fill, recovered
mass, recovered volume, retention or loss, and service portions.

```text
mass reconciliation variance =
  total input mass - recovered output mass - measured retained or discarded mass

volume yield variance =
  recovered output volume - target output volume
```

Do not convert a mass variance into dilution or infer an unmeasured volume.
Name unmeasured retention, spills, thawed residue, and scale precision as
interpretation limits.

## Physical observation register

| Field | Evidence class |
|---|---|
| Pourability and spoonability | `USER-OBSERVED` or `NOT OBSERVED` |
| Crystal texture and dry chunks | `USER-OBSERVED` or `NOT OBSERVED` |
| Free liquid and separation | `USER-OBSERVED` or `NOT OBSERVED` |
| Flavor and dilution perception | `USER-OBSERVED` or `NOT OBSERVED` |
| Blender behavior | `USER-OBSERVED` or `NOT OBSERVED` |
| Result after the service interval | `USER-OBSERVED` or `NOT OBSERVED` |

The host evaluates completeness and target matches. It does not turn a user
report into a certified physical result.

## Next-trial rule

Copy the current formula and operating vector before changing one
user-approved value. Keep the changed field, old value, new value, and reason
visible.

If the user names a variable without its next value, record
`NEXT VALUE REQUIRED`. A candidate that passes every target receives an exact
confirmation repeat rather than another adjustment.
