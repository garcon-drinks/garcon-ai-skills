# Sparse-data and freshness boundaries

## Sparse demand history

Keep a user-supplied scenario distinct from measured history. Two observations,
a memorable party, or a single empty bottle do not establish a statistical
buffer.

When history is too sparse for the requested method, offer one of these review
paths.

- The user can approve a named daily-rate scenario and label its confidence.
- A separate planning workflow can produce an approved forecast for recurring
  home use.
- More observations can be gathered before a statistical calculation.

No universal observation minimum applies. If the user does not approve a rate
and buffer, stop with `INSUFFICIENT DATA`.

## Freshness-limited items

Treat reconciled usable stock as the input boundary. Stock already blocked by a
freshness decision cannot enter `usable_on_hand_units`.

Apply a maximum-package cap only when an exact product rule or user decision
supports it. Preserve the rule in `maximum_packages_source`.

Wine-based aperitifs, vermouth, cream liqueurs, and other condition-sensitive
items need their product-specific freshness workflows. This package does not
invent a shelf-life window, inspect a bottle, or decide whether to use or
discard it.

## Demand scope

Recurring home-bar use belongs in this workflow. A party, reception, or other
event needs a separate event-demand plan before restocking arithmetic begins.

Never mix an event estimate into actual home usage without explicit user
approval and a named scenario.
