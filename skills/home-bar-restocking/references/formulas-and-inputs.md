# Formula and input contract

## Planning model

This skill uses a periodic review order-up-to model. It does not derive a
low-stock trigger.

For each item, calculate:

```text
demand_horizon_days = review_period_days + lead_time_days
forecast_demand_units = rate_per_day × demand_horizon_days
target_maximum_units = forecast_demand_units + target_buffer_units
projected_usable_units = usable_on_hand_units + confirmed_inbound_units
raw_replenishment_units = max(0, target_maximum_units - projected_usable_units)
base_packages = ceil(raw_replenishment_units / package_size_units)
minimum_adjusted_packages = max(base_packages, minimum_packages)
rounded_packages = ceil(minimum_adjusted_packages / order_multiple_packages)
                   × order_multiple_packages
```

The minimum applies only when raw replenishment is positive. A zero raw result
remains `no_purchase`.

An approved `maximum_packages` cap applies after package rounding. The output
preserves both the unconstrained count and any shortfall caused by the cap.

Budget and storage checks happen after the item calculations. A conflict does
not authorize automatic allocation.

## Required input

The calculator accepts one JSON object. Each decision-driving fact includes
provenance so another reviewer can check it.

```json
{
  "review_date": "2026-07-28",
  "currency": "GBP",
  "budget": 50,
  "storage_slots_available": 3,
  "items": [
    {
      "id": "gin",
      "name": "House gin",
      "unit": "ml",
      "demand_basis": {
        "type": "approved_forecast",
        "rate_per_day": 40,
        "source": "User-approved rolling forecast",
        "as_of": "2026-07-28",
        "confidence_label": "user-approved",
        "approved_by_user": true
      },
      "review_period_days": 14,
      "lead_time_days": 7,
      "target_buffer_units": 150,
      "target_buffer_source": "User approved 150 ml",
      "target_buffer_approved": true,
      "usable_on_hand_units": 300,
      "on_hand_reconciled_as_of": "2026-07-28",
      "confirmed_inbound_units": 0,
      "inbound_source": "User confirmed no inbound order",
      "inbound_confirmed": true,
      "package_size_units": 700,
      "package_size_source": "Supplier package record checked 2026-07-28",
      "minimum_packages": 0,
      "minimum_packages_source": "Supplier accepts a single package",
      "order_multiple_packages": 1,
      "order_multiple_source": "Supplier sells individual packages",
      "maximum_packages": null,
      "maximum_packages_source": null,
      "availability": "confirmed",
      "availability_source": "Supplier listing checked 2026-07-28",
      "price_per_package": 20,
      "price_source": "Supplier listing checked 2026-07-28",
      "storage_slots_per_package": 1
    }
  ]
}
```

`currency`, `budget`, and `storage_slots_available` accept `null` when those
constraints do not apply. A budget requires currency and dated price evidence.
A storage limit requires a per-package slot value for every item.

`maximum_packages` accepts `null`. A numeric cap requires its own source and
must align with the declared order multiple.

`approved_by_user`, `target_buffer_approved`, and `inbound_confirmed` must be
`true`. Source text alone does not prove that a demand basis, buffer, or zero
inbound quantity was reviewed.

Availability accepts `confirmed`, `unknown`, or `unavailable`. The last two
states block a final quantity without triggering a substitute search.

## Output contract

The calculator emits one JSON document and writes no files.

`ready_for_human_review` means every required fact is present and each declared
constraint passes. `constraint_conflict` preserves calculated quantities while
flagging budget or storage overage. `insufficient_data` with exit code 2 names
every validation failure.

Each item returns one of `reviewed_quantity`, `reduced_quantity`,
`no_purchase`, or `insufficient_data`.

The output also contains an SHA-256 hash of the exact parsed input,
formula components, package-rounding overage, shortfall after a cap, known
cost, constraint checks, unresolved facts, and
`external_action: not_performed`.
