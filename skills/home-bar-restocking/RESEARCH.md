# Research record

## Opportunity decision

Candidate B033 covers the recurring job of calculating replenishment quantities
after a home-bar count or budget review. Parent review selected
`home-bar-restocking` at 39 out of 50 after deduplication.

| Factor | Score |
|---|---:|
| Demand | 2 |
| Repeated usefulness | 5 |
| Garçon fit | 4 |
| Differentiation | 4 |
| Distribution value | 3 |
| Maintainability | 4 |
| Evaluation feasibility | 5 |
| Cross-platform portability | 5 |
| Discoverability | 3 |
| Implementation clarity | 4 |
| **Total** | **39** |

Every hard filter passed parent review. The package cannot approve its own
evidence gate.

## Demand and community evidence

Ahrefs API v3 returned the following rendered Keyword Explorer rows on
2026-07-27.

| Keyword | Country | Volume | Keyword Difficulty | Traffic Potential |
|---|---|---:|---:|---:|
| `liquor inventory management` | US | 60 | 2 | 1,900 |
| `liquor inventory management` | GB | 0 | unavailable | unavailable |

The keyword has substantial commercial-bar intent, so it supports adjacent
demand rather than proving the full home-bar forecasting job.

A [home-bar tracking discussion](https://www.reddit.com/r/cocktails/comments/15uzi67/how_do_you_guys_track_your_bottles/)
showed owners using visual checks, lists, and consumption records to identify
low or empty bottles. It was reviewed on 2026-07-27. The discussion supports
the recurring stock-tracking problem, not a precise quantity formula.

## Official planning evidence

All official pages below were verified on 2026-07-28.

| Source | Supported rule |
|---|---|
| [SAP target inventory position](https://help.sap.com/docs/SAP_INTEGRATED_BUSINESS_PLANNING/feae3cea3cc549aaa9d9de7d363a83e6/57a06724e63c4e709a8e30d47172439b.html) | Target inventory covers demand across lead time plus periods between replenishment, with safety stock added once. |
| [Microsoft reordering policies](https://learn.microsoft.com/en-ca/dynamics365/business-central/design-details-handling-reordering-policies) | Maximum-quantity planning orders the gap between projected inventory and a defined maximum, considers existing supply, and applies order modifiers. |
| [Microsoft safety-stock replenishment](https://learn.microsoft.com/en-us/dynamics365/supply-chain/master-planning/safety-stock-replenishment) | Safety stock is an explicit inventory quantity used to reduce stockout risk; the configured minimum can vary by period. |
| [Oracle inventory optimization calculations](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_0702045810.html) | Reorder point combines demand during lead time with safety stock, while statistical calculations state their data assumptions and stop on insufficient lead-time observations. |
| [Oracle reorder point planning](https://docs.oracle.com/cd/A60725_05/html/comnls/us/inv/roplan.htm) | Mean-absolute-deviation safety stock requires sufficient forecast and actual-demand history. |

The repair ledger recorded an SAP URL containing a `PRODUCT_ID` placeholder.
That path resolved to a generic help portal on 2026-07-28 and did not expose the
claimed article. This package excludes it from the procedural basis and uses
the current SAP Integrated Business Planning page above.

## Existing alternatives

The [Jotform Home Bar Inventory App Template](https://www.jotform.com/app-templates/home-bar-inventory-app)
records stock changes without exposing replenishment math across usage, horizon,
lead time, inbound supply, package rounding, and constraints.

Maya's
[`inventory-check`](https://github.com/cvander/Maya/blob/a246e42d15c2c111eaebff4b4e720cf5f410cd5e/skills/inventory_check/SKILL.md)
compares stored quantity with a pre-existing threshold. It does not calculate
an order-up-to quantity.

[theBartender.ai](https://thebartender.ai/) is adjacent through event and
shopping planning. Its closed workflow does not expose the recurring home-bar
formula or review contract.

## Procedure boundary

The shared core starts with reconciled usable stock and an approved demand
basis. It calculates horizon demand, adds one approved buffer, subtracts
confirmed inbound supply, rounds to explicit package rules, checks declared
limits, and stops at human review.

Inventory reconciliation belongs to `home-bar-inventory-audit`. Event beverage
demand, starter collection design, live market lookup, checkout, substitutions,
and external inventory edits stay outside this invocation.

Sparse data supports named scenarios or a user-approved rate. No source in the
evidence set establishes a universal minimum history length for home bars.

Perishable caps require an exact product rule from a freshness workflow. A
generic vermouth or cream-liqueur window is unsupported.

## Maintenance

The Garçon skill maintainer owns formulas, schema documentation, source review,
and fixtures for rounding, inbound supply, no-purchase, sparse data, budget,
storage, and freshness handoffs.

Users own current stock, demand, lead time, package, price, availability,
minimum, multiple, buffer, and constraint facts.

Recheck linked official documentation when formulas or field meanings change.
Record a new evidence date before altering the calculation contract.
