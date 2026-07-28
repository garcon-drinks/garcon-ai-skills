# Input contract

The calculator accepts one JSON object.

| Field | Requirement |
|---|---|
| `recipe_name` | Non-empty name |
| `servings` | Positive number |
| `currency` | One non-empty currency code or label |
| `assessment_date` | Non-empty date |
| `ingredients` | Non-empty list with unique names |

Each ingredient records `name`, `recipe_amount`, `recipe_unit`, and
`cost_basis`.

A complete cost basis uses these fields.

| Field | Requirement |
|---|---|
| `basis_amount` | Positive usable package, batch, or item quantity |
| `basis_unit` | Unit compatible with the recipe amount |
| `cost_low` | Non-negative cost in the declared currency |
| `cost_high` | Cost greater than or equal to `cost_low` |
| `source` | Dated label, receipt, batch record, or user assumption |

Set `cost_basis` to `null` when a price is missing. The calculator then blocks
the recipe and per-serve totals.

The only built-in conversion is 1 US fluid ounce to 29.57353 milliliters.
Count units never convert.
