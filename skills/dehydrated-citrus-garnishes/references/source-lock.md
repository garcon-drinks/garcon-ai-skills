# Source lock

Read this reference before issuing or reviewing an operational drying plan.

## Establish applicability

One row is required for each source role.

| Role | Required evidence |
|---|---|
| Preparation and drying | Sliced citrus, selected appliance method, exact preparation values, checkpoint basis, and endpoint |
| Cooling | Exact interval and applicability when another selected source supplies no interval |
| Conditioning | Dried and cooled fruit, container, duration, daily action, moisture decision, and restart rule |
| Appliance | Exact model, permitted temperature, load, trays or racks, airflow, door or vent position, and operating limits |

An extension source does not replace the appliance manual. A manual does not
establish food-specific dryness or conditioning.

## Preserve method-specific values

The collected extension evidence contains distinct endpoints and conditioning
formats.

| Source | Applicable contribution |
|---|---|
| [UC ANR Preserving Citrus](https://ucanr.edu/sites/mfp_of_cs/files/342435.pdf) | Sliced-citrus washing, a source-specific thickness range, oven and dehydrator examples, flipping, and its stated endpoint |
| [UC ANR Conditioning Dried Foods](https://ucanr.edu/sites/default/files/2023-08/386756.pdf) | A cooled-food prerequisite, loose fill in a transparent container, a stated conditioning period, daily separation, condensation checks, and return to drying |
| [USU conditioning guidance](https://extension.usu.edu/preserve-the-harvest/research/drying-conditioning-curing-fruits-vegetables) | A separate dried-fruit conditioning format, daily feel checks, moisture response, and insect-exposure branch |
| [USU dryness testing](https://extension.usu.edu/preserve-the-harvest/research/drying-testing) | A separate generic-fruit cooled feel, cut-and-press, and separation endpoint |
| [UMN drying guidance](https://extension.umn.edu/preserving-and-preparing/drying-food) | Drying variables, airflow, case-hardening warning, cooling, containers, and storage conditions |

Use values only from the source named in the user's batch plan. Record example
temperature and time as source-specific checkpoints rather than proof of
dryness.

The UC citrus endpoint and generic USU fruit endpoint are not interchangeable.
If the chosen sources conflict on the same field, emit
`STOPPED: SOURCE OR APPLIANCE EVIDENCE MISSING` until the user selects one
applicable method.

A document that says food must be cooled without stating an interval owns the
prerequisite rather than the duration. A separate applicable source can own the
interval without creating a same-field conflict.

## Reject unsupported substitutions

| Proposed substitution | Decision |
|---|---|
| A blog time replaces the selected extension method | Reject |
| An oven value is copied to a dehydrator | Reject |
| A general fruit endpoint overrides a citrus-specific endpoint | Reject |
| A warm slice is treated as the cooled endpoint | Reject |
| A manufacturer timer is treated as dryness proof | Reject |
| A duration from another batch becomes a shelf life | Reject |

Source lock completes when every value has one applicable owner and no
conflicting field remains.
