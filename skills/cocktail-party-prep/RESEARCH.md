# Research record

## Candidate decision

This package implements candidate C015 from the July 2026 Garçon open-source skill review.

Parent review scored the candidate 38 out of 50, approved every hard filter, and selected it at rank 24.

The exclusive boundary is a backward drink-prep schedule built from a fixed service time, supplied tasks, dependencies, durations, owners, sourced safety limits, quality preferences, and declared cold or transport capacity. Quantity estimates, menu selection, live service control, and invented freshness windows stay outside the package.

## Current evidence

| Evidence | Evidence date | Supported design decision |
|---|---|---|
| [Batched cocktail preparation for a party](https://www.reddit.com/r/cocktails/comments/1s1ixel/batched_cocktail_preparation_for_party/) | 2026-07-27 review of a March 2026 discussion | Hosts need a dependency-aware split between advance preparation and service-day tasks; community freshness claims conflict |
| [Best big-batch cocktails for a party](https://www.reddit.com/r/cocktails/comments/1kdffha/best_bigbatch_cocktails_for_a_party/) | 2026-07-27 review of a 2025-05-02 discussion | Dispenser use and make-ahead timing create storage questions that community advice cannot resolve as safety rules |
| [FDA juice safety](https://www.fda.gov/food/buy-store-serve-safe-food/what-you-need-know-about-juice-safety) | Reviewed 2026-07-27 | Fresh-squeezed or untreated juice carries contamination risk; appearance and taste do not establish safety |
| [FoodSafety.gov party food safety](https://www.foodsafety.gov/blog/dont-let-end-zone-become-danger-zone-your-guide-hosting-penalty-free-super-bowl-party) | Reviewed 2026-07-27 | Covered perishable items need controlled cold holding and authority-defined room-temperature limits |
| [FDA egg safety for beverages](https://www.fda.gov/food/retail-food-industryregulatory-assistance-training/assuring-safety-eggs-and-menu-and-deli-items-made-raw-shell-eggs) | Reviewed 2026-07-27 | Uncooked egg-fortified beverages require pasteurized eggs or egg products |
| [FoodKeeper](https://www.foodsafety.gov/keep-food-safe/foodkeeper-app) | Reviewed 2026-07-27 | Product-specific storage guidance belongs in a maintained authority layer |

The closest generic AI collision is [AgentDock Event Checklist Creator](https://agentdock.ai/prompt-library/lifestyle/productivity/event-checklist-creator), which generates a general countdown checklist. [AgentDock Party Planning Guide](https://agentdock.ai/prompt-library/lifestyle/productivity/party-planning-guide), [NailedIt party prompts](https://nailedit.ai/prompts/party-planning), and [DinnerSet](https://www.oogalyboogaly.com/) also produce event timelines. None of the reviewed alternatives discloses a drink-specific backward pass with sourced safety limits, separate sensory windows, dependency stops, and cold-capacity reconciliation.

Ahrefs returned exact volume `0` for `cocktail party timeline` in both the US and GB on 2026-07-27. Keyword Difficulty and Traffic Potential were unavailable. Selection rests on repeated job evidence and procedural value rather than search volume.

## Evidence limits carried into the package

The reviewed sources do not establish a universal freshness window for citrus juice, syrups, vermouth, mixed batches, or garnishes.

Sugar, alcohol, freezing, appearance, and taste cannot establish shelf stability for an unspecified mixture.

A component's label or authority guidance does not prove a finished mixture's safe window unless that source covers the mixture.

Food Code material cannot be presented as the law for every home event or jurisdiction.

These limits produce the unresolved-task stop, source labels, quality-only branch, and prohibition on inferred safety windows.

## Maintenance

Maintenance owner: Garçon skill maintainer.

Evidence reviewed: 2026-07-27.

Review every official link and product-source rule at least annually. Re-run both host matrices after any change to required inputs, backward-pass arithmetic, safety precedence, output states, or adapter paths.

## Product connection

[Garçon](https://fixmeadrinkapp.com/) can supply recipe components after a host approves the menu. Product output never replaces the safety sources or owner confirmations required by this package.
