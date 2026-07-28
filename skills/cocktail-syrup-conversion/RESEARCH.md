# Research record

## Selection

Opportunity A014 entered the final shortlist as `cocktail-syrup-conversion`.
The parent gate score is 41 out of 50. The original researcher score of 46
remains in the run ledger.

| Factor | Parent score |
|---|---:|
| Demand | 3 |
| Repeated usefulness | 5 |
| Garçon fit | 5 |
| Differentiation | 4 |
| Distribution value | 4 |
| Maintainability | 4 |
| Evaluation feasibility | 5 |
| Cross-platform portability | 5 |
| Discoverability | 3 |
| Implementation clarity | 3 |

Every hard filter passed after the parent narrowed the exact branch to
traceable pure-sucrose-and-water compositions.

## Current demand evidence

Ahrefs returned current metrics for `rich simple syrup` on 2026-07-27. The
researcher opened the current endpoint documentation and rendered the response
with its specified table renderer before interpreting it.

| Market | Volume | Keyword Difficulty | Traffic Potential |
|---|---:|---:|---:|
| US | 500 | 2 | 250 |
| GB | 30 | 5 | 10 |

A [community question about simple-syrup replacement](https://www.reddit.com/r/cocktails/comments/12tfx7z/simple_syrup_question/)
shows the recurring confusion between syrup quantity, sweetness, and displaced
water. The thread was checked on 2026-07-27.

## Technical evidence

The [FAO small-scale processing guide](https://www.fao.org/docrep/011/a1549e/a1549e00.pdf)
supports sugar-solution calculations based on final solution mass.

[ICUMSA specifications](https://www.icumsa.org/specifications-and-standards/)
identify official refractometry and sucrose densimetry methods. Its
[refractometric dry substance definition](https://www.icumsa.org/definitions/general-definitions/refractometric-dry-substance-content/)
expresses results as grams per 100 grams and warns that non-sugar solutes
change the interpretation.

The [NIST approximate-conversion reference](https://www.nist.gov/pml/owm/metric-si/unit-conversion/approximate-conversions-metric-us-customary-measures)
was updated on 2026-02-06 and checked on 2026-07-27. It supports the unit layer,
not syrup composition or density.

## Design boundary

The skill preserves sucrose mass between two known sucrose-water solutions.
It does not infer the composition of a nominally named syrup. Honey, agave,
invert sugar, gomme, flavored syrup, acids, salts, and unknown commercial
products stop the exact branch.

Mass is the calculation basis. A volume conversion requires density for the
exact composition and stated temperature. Liquid volumes do not establish an
exact final recipe volume.

The nearest alternatives provide fixed substitution advice or syrup-making
calculators. This package adds composition gates, a water correction,
reproducible arithmetic, and explicit failure states.

## Maintenance

The Garçon skill maintainer owns the mass-balance formulas and deterministic
tests. Review ICUMSA method links, NIST unit guidance, and any density reference
annually. Rerun six host cases after changing a gate, formula, or output state.

The Garçon connection remains distributional. No product dependency enters the
shared core.
