# Research record

Candidate A008 received a parent score of 40 out of 50 on 2026-07-27. The
original researcher score was 42, and both values remain visible in the run
ledger.

## Repeated job and demand

Home bartenders need to turn an imprecise instruction such as `shake well` into
a repeatable protocol for their recipe, ice, shaker, fill, and technique.

Ahrefs returned current demand for `how to shake a cocktail` on 2026-07-27.

| Country | Volume | Keyword Difficulty | Traffic Potential |
|---|---:|---:|---:|
| US | 200 | 1 | 200 |
| GB | 70 | 0 | 30 |

The sector research rendered the Ahrefs overview response before recording
these values.

A [current technique discussion](https://www.reddit.com/r/cocktails/comments/1t6q7rh/shaking_technique/)
shows a working bartender separating citrus, foam, texture, strain, and
repeatability questions. A second
[measurement discussion](https://www.reddit.com/r/cocktails/comments/vli7iy/those_of_you_who_have_taken_the_time_to_measure/)
shows the limits of a fixed count or duration across different ice and
equipment.

## Experimental evidence

[Cooking Issues, Cocktail Science in General](https://www.cookingissues.com/index.html%3Fp%3D4585.html)
supports direct measurement and reports a 12-to-15-second result under its own
conditions.

[Cocktails: The Science of Shaking](https://www.cookingissues.com/index.html%3Fp%3D1491.html)
documents why final temperature and dilution resist a universal first-principles
answer. The
[Pegu Club shake-off](https://cookingissues.com/2009/08/19/cocktail-science-pegu-club/)
also demonstrates that texture remains a physical observation.

These sources support a controlled trial and do not certify one time, ice
format, temperature, dilution percentage, or sensory result for every setup.

## Existing alternatives

The current `michaelpersonal/cocktail-skills` package returns fixed technique
guidance through its `build-recipe` skill. Louisville Bartender supplies
historical shake advice.

Neither alternative runs a portable one-variable calibration loop with required
measurements, an observation register, and explicit incomparable-trial stops
for Claude Code and Codex.

## Design boundary

This skill owns trial reconciliation after shaking is selected. Technique
selection, stirred drinks, ice selection, equipment purchasing, and physical
certification stay outside its trigger.

Mass difference is recorded as net mass change because transfer loss, retained
liquid, ice fragments, and device precision constrain any dilution
interpretation. Texture, foam, fill, seal behavior, and the service-delay result
remain user-observed.

## Maintenance

The Garçon skill maintainer owns the procedure and comparison contract. Review
timing examples annually, rerun both host matrices after any status or control
field change, and retain source access dates in the timing reference.

The [Garçon](https://fixmeadrinkapp.com/) connection is distributional. The
calibration core does not depend on the product.
