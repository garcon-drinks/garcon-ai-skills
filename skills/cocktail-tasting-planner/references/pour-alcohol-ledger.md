# Pour and alcohol ledger

Read this reference before calculating sample liquid, pure alcohol, or material
counts.

## Sample-liquid calculation

Use one unit within a liquid ledger.

```text
participant liquid = assigned participants × sample volume
required sample liquid = participant liquid + declared preparation allowance
total flight liquid = sum of required sample liquid
```

The preparation allowance covers only the user's stated transfer, setup, or
measurement basis. It is not a default percentage. Record discarded allowance
separately from participant pours.

Apply the user's device increment after showing unrounded quantities. Do not
move a rounding difference into another sample.

## Pure-alcohol calculation

For a volume basis:

```text
pure alcohol volume = served sample volume × final served ABV fraction
```

Sum assigned samples per participant. Use the selected jurisdictional
denominator only when reporting a standard-drink equivalent.

The United States module uses the
[CDC standard-drink reference](https://www.cdc.gov/alcohol/standard-drink-sizes/index.html),
dated December 12, 2024. It defines one US standard drink as 0.6 fluid ounces
or 14 grams of pure alcohol.

```text
US standard-drink equivalent =
  planned pure alcohol in fluid ounces / 0.6 fluid ounces
```

Do not mix the fluid-ounce and gram denominators. Another jurisdiction requires
its own current source and formula.

## Assignment ledger

Create one row per participant and sample.

| Field | Required value |
|---|---|
| Participant code | Stable non-identifying code |
| Sample code | Stable code or open identity |
| Assignment | `ASSIGNED`, `DECLINED`, `ALCOHOL-FREE`, or `UNRESOLVED` |
| Sample volume | Exact assigned volume |
| Final served ABV | Exact evidence or `NOT APPLICABLE` |
| Pure alcohol | Calculated figure or `UNRESOLVED` |
| Order position | Integer or `NOT ASSIGNED` |

An unresolved assignment prevents a ready packet. A declined sample stays
declined and receives no replacement unless the participant supplied one.

## Material ledger

Count vessels by concurrent service need, not automatically by total pours.
Record the user's wash-and-reset plan before reusing a vessel.

Participant sheets, pencils, code labels, water settings, palate-reset units,
trays, waste vessels, and accessibility aids use supplied counts plus
user-selected spares. Unknown inventory stays a gap.

