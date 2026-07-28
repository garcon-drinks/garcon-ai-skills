# Response contract

Load this reference before response reconciliation or normalization.

## Required event fields

| Field | Required value |
|---|---|
| Event key | Stable nonpublic identifier |
| Eligible guest total | Nonnegative whole number |
| Response mode | `named`, `pseudonymous`, or `anonymous` |
| Coverage threshold | Host-supplied percentage or `unknown` |
| Response cutoff | Date and timezone, or `unknown` |
| Cutoff state | `open`, `closed`, or `unknown` |
| Approved categories | Fields the compiler can normalize |

## Required response fields

Each named or pseudonymous record needs one allowed stable response ID and one
cutoff state. Anonymous input uses aggregate response units without an ID.

Every answer retains four values.

| Value | Meaning |
|---|---|
| Source field | Original survey or supplied column |
| Source wording | Exact guest-supplied value |
| Normalized result | Approved category or `OUT OF SCHEMA` |
| Evidence class | Constraint, preference, unknown, or conflict |

## Counting rules

A reconciled named response counts once even when it contains several
preferences. An anonymous response unit also counts once, but it cannot support
a guest-level record.

Rows with the same stable ID remain duplicates until the user supplies a
resolution rule. Do not choose the latest row, merge answers, or discard a
record without that rule.

Blank fields stay `UNKNOWN`. A missing response is not a preference for
whatever the majority selected.

A reconciled nonresponse counts toward the missing total and supplies no
field-level answer. It does not become a conflict unless the host's schema marks
a specific field mandatory for every eligible guest.

Count its unknown fields as the number of approved fields. Keep that arithmetic
separate from explicit blanks in submitted responses.

## Controlled categories

Use only categories approved in the input schema. A minimum schema can include
alcohol participation, caffeine constraint, ingredient or dietary wording,
drink category, flavor direction, sweetness preference, service preference,
and free-text review.

The category list organizes responses. It does not authorize a recipe,
ingredient, or medical decision.

The response contract is complete when every response unit has one count,
every answer has one evidence class, and nonexclusive totals remain labeled.
