# Research record

Candidate A009 received a parent score of 39 out of 50 on 2026-07-27. The
original researcher score was 42, and both values remain visible in the run
ledger.

## Repeated job and demand

Cocktail makers need a repeatable endpoint for a clear, low-aeration drink
prepared with their recipe, vessel, spoon, ice, fill, cadence, and duration.

Ahrefs returned demand for `how to stir a cocktail` on 2026-07-27.

| Country | Volume | Keyword Difficulty | Traffic Potential |
|---|---:|---:|---:|
| US | 150 | 3 | 90 |
| GB | 10 | Unavailable | Unavailable |

The sector research rendered the Ahrefs overview response before recording
these values.

A [community discussion about over-dilution](https://www.reddit.com/r/cocktails/comments/zzdijr/how_can_i_know_if_im_over_diluting_a_cocktail/)
connects temperature, dilution, glass treatment, and service ice. The discussion
dates to 2022, so the audit reduced confidence in community freshness.

A second
[shake-or-stir discussion](https://www.reddit.com/r/cocktails/comments/17tcpvk/im_an_amateur_why_are_some_drinks_shaken_and_some/)
shows the fixed-turn-count alternative. Counting rotations alone does not
control ice condition, starting temperature, cadence, or glass heat.

## Experimental evidence

[Cooking Issues, Cocktail Science in General](https://www.cookingissues.com/index.html%3Fp%3D4585.html)
supports direct measurement and distinguishes stirring from shaking under its
tested conditions.

[Cocktails: The Science of Shaking](https://www.cookingissues.com/index.html%3Fp%3D1491.html)
documents why temperature and dilution resist a universal first-principles
answer. Shake timing cannot become a stir endpoint.

These sources support controlled measurement and do not certify a duration,
turn count, cadence, ice format, temperature, dilution percentage, or sensory
result for every setup.

## Existing alternatives

The current `michaelpersonal/cocktail-skills` package returns fixed technique
guidance through its `build-recipe` skill. Louisville Bartender supplies
historical stir advice.

Neither alternative runs a portable one-variable stir calibration with device
precision, service treatment, an observation register, and explicit
incomparable-trial stops for Claude Code and Codex.

## Design boundary

This skill owns trial reconciliation after stirring is selected. Technique
selection, shaken drinks, ice selection, equipment purchasing, and physical
certification stay outside its trigger.

Mass difference remains net mass change because transfer loss, retained liquid,
ice fragments, and device precision constrain dilution interpretation. Clarity,
ice fracture, texture, vessel behavior, and later service-ice results remain
user-observed.

## Maintenance

The Garçon skill maintainer owns the procedure and comparison contract. Review
timing examples annually, seek a current community recurrence source during
that review, and rerun both host matrices after any status or control change.

The [Garçon](https://fixmeadrinkapp.com/) connection is distributional. The
calibration core does not depend on the product.
