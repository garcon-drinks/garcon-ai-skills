# Batch calculation reference

Read this reference whenever a batch quantity is calculated or rounded.

## Establish one numeric basis

Use either mass or volume throughout a calculation. Every ingredient quantity,
reference measurement, target yield, container maximum fill, and pour must
share that basis.

Do not convert mass to volume from ingredient names. A user-supplied,
source-backed density belongs in the input record when conversion is necessary.
Without it, return the missing-evidence stop.

## Reconcile the tested serve

```text
undiluted recipe total per serve = sum of included ingredient quantities
reference variance = reference before - undiluted recipe total per serve
measured water per serve = reference after - reference before
```

Compare absolute reference variance with the user's device tolerance. A result
outside tolerance makes the reference `UNRECONCILED` and prevents a ready
state.

## Apply one scale factor

For each included ingredient:

```text
batch ingredient = per-serve ingredient × scale factor
batch water = measured water per serve × scale factor
expected final liquid = reference after × scale factor
reconciliation variance =
  expected final liquid - sum(batch ingredients and batch water)
```

The absolute reconciliation variance must remain within the user's cumulative
rounding tolerance.

## Control rounding

Show unrounded results first. Apply only user-supplied measurement increments.
After rounding, recompute the expected total and disclose the new variance.

Do not silently move a rounding difference into water. The user can approve one
explicit adjustment after seeing its effect.

## Target-yield interpretation

A target final liquid yield includes the tested water addition. It excludes
garnishes, rinses, separate carbonated top-ups, and fresh service ice.

When the scale factor is fractional, report nominal tested-serve equivalents.
Do not round to a whole serving unless the user requires whole pours and
accepts the changed yield.

