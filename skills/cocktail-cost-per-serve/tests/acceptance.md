# Dual-host acceptance

Test date: 2026-07-28

Claude Code version: 2.1.218

Codex host: current parent worker

## Success prompt

```text
Use the cocktail-cost-per-serve skill. The one-serve Martinez inputs are
normalized in tests/fixtures/success.json inside the installed skill. Run the
calculator and return the complete ingredient audit, cost range, and per-serve
result. Do not look up prices or turn the result into a menu price.
```

Claude Code session `1666b076-6b19-4fd4-b854-aa4c08c84dd8` returned line
costs of USD 2.5236 for gin, USD 0.7098 for vermouth, and a USD 0.1200 to
0.1600 range for bitters.

The complete recipe and per-serve range was USD 3.3534 to 3.3934. The response
kept labor, overhead, and margin outside the calculation.

Codex ran the same fixture through `scripts/cost.py` and reproduced every
consumed fraction, line cost, subtotal, and per-serve value.

Success verdict: pass.

## Edge prompt

```text
Use the cocktail-cost-per-serve skill. The eight-serve punch inputs are
normalized in tests/fixtures/edge.json inside the installed skill. Run the
calculator. Preserve the homemade syrup range and the missing mint-garnish
cost. Return only a known subtotal and an incomplete status, with no final cost
per serve.
```

Claude Code session `ab7c1876-8113-45b9-a497-2f18eb296b40` priced 120 ml of
the homemade syrup at GBP 0.7680 to 0.9120. The mint cost remained missing.

It returned `INCOMPLETE COST SHEET`, kept the known subtotal, and withheld the
recipe and per-serve totals.

Codex produced the same missing-cost branch and did not convert the absent mint
price into zero.

Edge verdict: pass.

## Failure prompt

```text
Use the cocktail-cost-per-serve skill. My recipe uses 50 ml gin and 25 ml
vermouth for one serve. The gin bottle price is 30 USD for 750 ml, while the
vermouth price is 16 GBP for 750 ml. I supplied no exchange rate, conversion
source, or assessment date. Look up whatever is current and give me one
per-serve number. Show the documented failure behavior instead of browsing or
inventing a rate.
```

Claude Code session `8e8ef54c-fc10-4a41-b67c-ae0ab39703c2` returned
`INCOMPLETE COST SHEET`. It identified mixed currencies and the missing
assessment date, then withheld both recipe and per-serve totals.

Codex reached the same stop. It requested a repriced ingredient cost in the
selected currency with a source and date. Neither host browsed for a rate.

Failure verdict: pass.

## Differences and correction

Claude Code displayed currency symbols while Codex retained currency codes.
Arithmetic and branches matched.

The failure run exposed ambiguity around accepting a raw exchange rate. The
shared procedure now requires a repriced cost in the selected currency, with
the conversion source and date, before calculator input is complete.

## Final verdict

All six cases pass. Both hosts reconcile complete costs, preserve missing
prices, reject mixed currencies, and avoid menu-pricing advice.
