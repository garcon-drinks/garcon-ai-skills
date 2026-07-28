# Research record

Candidate A003 received a parent gate score of 43 out of 50. The researcher
score was 47. Both values remain in the run evidence, and this package does not
approve its own gate.

## Repeated job and demand

Cocktail makers repeatedly turn one stirred, spirit-forward specification into
a measured bottle batch, then reconcile water, yield, container fill, pour
size, and per-glass finishes.

Ahrefs returned current data for `batch cocktails` on 2026-07-27.

| Country | Volume | Keyword Difficulty | Traffic Potential |
|---|---:|---:|---:|
| US | 1,900 | 3 | 6,800 |
| GB | 150 | 0 | 1,400 |

The research lane opened the current Ahrefs endpoint documentation and rendered
the response with its specified table renderer before recording these values.

A [community discussion](https://www.reddit.com/r/cocktails/comments/zwoeaw/proper_dilution_for_batches_stirred_cocktails/)
records a recurring need for reproducible Manhattan dilution and pour-and-serve
planning when no mixing step occurs at service.

## Current process evidence

[BatchCalc](https://www.batchcalc.com/) supports ingredient entry, scaling by
servings or final volume, explicit dilution selection, and container-yield
calculation. Its preset percentages are product choices, not universal targets.

The [Brorano batch dilution guide](https://brorano.com/guides/how-to-calculate-cocktail-batch-dilution)
supports measuring one correctly prepared serve before and after dilution,
multiplying the gained water by planned servings, defining percentage basis,
keeping carbonated top-ups and finishes separate, and checking a small batch at
the intended service state.

The sources were checked on 2026-07-27 and opened again during construction on
2026-07-28.

## Existing alternatives

BatchCalc provides a convenient calculator, but its preset route does not
require the user's measured reference, validate a common measurement basis, or
stop unsupported storage and freezer claims.

The sector skill landscape found adjacent recipe-scaling and dosage tools.
No exact portable package surfaced for a measured reference, still-component
boundary, container allocation, service-only register, user pilot, and
dual-host stop contract.

## Design boundary

This skill owns the still-liquid batch sheet for one spirit-forward recipe.
General recipe scaling, fresh-citrus holding, carbonation, frozen texture,
event purchasing, perishable-ingredient guidance, and shelf-life decisions
remain separate jobs.

Every calculation uses one declared mass or volume basis. The measured
reference replaces a generic dilution percentage. Component disposition and
later holding rely on user-supplied exact evidence; the skill never infers
stability from alcohol content or ingredient category.

## Maintenance and residual risk

The Garçon skill maintainer owns the arithmetic contract, test fixtures,
source review, and invocation boundaries. Review the current calculation
sources and acceptance cases annually. Any storage, freezer, or
ingredient-specific handling branch requires authoritative evidence and new
tests before release.

Reference measurements retain device, tare, transfer, ice-retention, and
reading error. Container maximum fill remains user-supplied. A written host
cannot inspect a pilot, certify flavor or temperature, or approve safety.

The [Garçon](https://fixmeadrinkapp.com/) connection is distributional. The
shared batching procedure does not depend on the product.

