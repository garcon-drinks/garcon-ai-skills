# Conditioning and handoff

Read this reference after the selected cooled endpoint passes.

## Condition the batch

Create one row per required day under the selected conditioning source.

| Field | Required observation |
|---|---|
| Date and day | Calendar date plus sequence day |
| Container | Material, closure, fill level, and damage screen |
| Daily action | Exact shake, stir, separation, or feel check from the selected source |
| Condensation | `NONE REPORTED` or exact user observation |
| Piece condition | User-observed dryness distribution, sticking, softness, or unexpected change |
| Spoilage screen | Mold, pest evidence, off odor, or `NONE REPORTED` |

An incomplete day keeps the batch in `CONDITIONING IN PROGRESS: DAILY CHECK
REQUIRED`.

Condensation without a discard condition returns the batch to its selected
drying method. The user supplies the next checkpoint, then performs a new cooled
endpoint test. A passing redried batch restarts conditioning at day one.

Mold, pest damage, off odor, or another source-defined discard condition invokes
`STOPPED: DISCARD CONDITION REPORTED`. Do not scrape, wash, redry, taste, or
salvage that batch. Route container cleaning and sanitation to the user's
applicable official guidance instead of writing a procedure.

## Prepare the handoff

Storage handoff requires a package that matches the selected extension guidance
and a completed label.

| Label field | Required value |
|---|---|
| Batch | Unique identity |
| Product | Citrus type and slice form |
| Dates | Preparation and conditioning completion |
| Method | Drying and conditioning source titles |
| Treatment | Pretreatment or insect-control disclosure |
| Package | Container and closure |
| Conditions | Source-specific cool, dry, dark, and moisture-control requirements that apply |
| Inspection | Moisture, mold, odor, pests, and package damage |
| Use-by | `NOT ASSIGNED` |

The handoff does not certify microbial safety or set a shelf life. A later
moisture or condition report requires a new review, and this package supplies no
post-storage rescue.

Handoff completes when every field is present, conditioning has no unresolved
moisture, and the label contains no invented deadline.
