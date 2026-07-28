# Composition evidence

Load this reference whenever a syrup ratio, refractometer value, density, or
volume affects the conversion.

## Declared mass ratio

A verified sucrose-mass to water-mass ratio can be normalized directly.

```text
1:1 by mass = 1 / (1 + 1) = 0.5 sugar mass fraction
2:1 by mass = 2 / (2 + 1) = 0.666666... sugar mass fraction
```

The ratio must state its basis. Kitchen labels and a ratio without `by mass`
do not establish a mass fraction.

Pass exact ratios to the calculator as parts.

```json
{
  "composition": "pure_sucrose_water",
  "mass_ratio": {
    "sugar_parts": "2",
    "water_parts": "1"
  }
}
```

## Refractometric result

[ICUMSA](https://www.icumsa.org/definitions/general-definitions/refractometric-dry-substance-content/)
defines refractometric dry substance content in grams per 100 grams. In a pure
sucrose-water solution measured under a compatible method, that value can
support the sugar mass fraction.

Other dissolved material changes refractive behavior. Honey, agave, invert
sugar, flavor extracts, acids, salts, gums, fruit, and mixed commercial
formulas therefore fail the exact-sucrose gate.

Adding flavoring to a homemade syrup does not preserve the pure-sucrose-water
classification. Do not call its contribution negligible to force an exact
result.

A producer specification can support a separate ingredient-specific review.
It does not make a flavored commercial formula eligible for this exact branch.

## Density and volume

Volume becomes mass only through density for the exact composition at the
stated temperature.

```text
mass = volume * density
```

A density copied from another concentration, another solute mixture, or an
unstated temperature does not pass. The
[NIST conversion reference](https://www.nist.gov/pml/owm/metric-si/unit-conversion/approximate-conversions-metric-us-customary-measures)
supports unit conversion but supplies no product-specific syrup density.

## Evidence decision

Classify the input as one result.

| Result | Condition |
|---|---|
| `EXACT MASS BASIS` | Pure sucrose-water composition and mass are traceable |
| `VOLUME CONVERSION SUPPORTED` | Exact density and temperature convert the supplied volume |
| `COMPOSITION NOT ESTABLISHED` | Solute identity or mass fraction is missing or mixed |
| `MASS BASIS MISSING` | Original amount is volume-only without compatible density |

This reference is complete when the selected result follows from named
evidence and no nominal product label substitutes for composition.
