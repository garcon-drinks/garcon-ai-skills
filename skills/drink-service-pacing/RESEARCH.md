# Research record

## Candidate decision

This package implements candidate C014, `drink-service-pacing`, from the July 27, 2026 Garçon open-source skill review.

The parent score is 41 out of 50. Parent review approved the hard filters and selected the candidate at rank 15.

Its exclusive boundary is a pre-event service run sheet built from arrival waves, expected requests, verified menu throughput, staffing, service points, and reviewed recovery options. Beverage purchasing, preparation scheduling, staffing estimates, live queue control, autonomous intervention, and external communication remain excluded.

## Current evidence

| Evidence | Date | Supported design decision |
|---|---|---|
| [Cocktail menu service concerns](https://www.reddit.com/r/weddingplanning/comments/1t0839x/be_honestam_i_overdoing_it_with_our_cocktail_menu/) | April 2026; page displayed three months old on 2026-07-27 | Unfamiliar choices, signage, batching, passed drinks, staffing, and service points affect line pressure |
| [Bartenders for a 275-person event](https://www.reddit.com/r/weddingplanning/comments/1o0y1ij/bartenders/) | 2025-10-08 | Opening cocktail hour creates concentrated demand, while drink complexity and service configuration change throughput |
| [Shortened cocktail hour](https://www.reddit.com/r/weddingplanning/comments/1kr7d4u/shortened_cocktail_hour/) | 2025-05-20 | Short phases need a capacity check, and passed drinks remain a venue-reviewed option rather than a guaranteed fix |
| [Reception timeline and last call](https://www.reddit.com/r/weddingplanning/comments/1ittgen/need_feedback_timeline_dancing_time_cocktail_hour/) | 2025-02-20 | Guest transitions need explicit buffers, while late service and last call interact with the event sequence |
| [Timeline with a required bar closure](https://www.reddit.com/r/weddingplanning/comments/1thz71f/tweak_my_timeline/) | 2026-05-19 | Venue rules can force a declared pause state |
| [Wedding timeline](https://www.reddit.com/r/weddingplanning/comments/1u7j6qt/wedding_timeline/) | 2026-06-16 | Arrival, service, meal, entertainment, closure, and exit times belong in one tolerant run sheet |
| [CDC impaired-driving prevention](https://www.cdc.gov/impaired-driving/what-you-can-do/index.html) | 2026-01-28 | Alcohol-free access and preplanned transport belong in the responsible-close review |

The public landscape review found [Networking Event Bar Setup](https://www.makeitadoublellc.com/corporate-event-bar-setup) as the closest current manual alternative. No exact AI service-pacing planner appeared in the recorded GitHub, skills.sh, SkillMD, Claude, Codex, GPT, and prompt-library searches.

## Evidence limits carried into the skill

No reviewed source validates a universal bartender-to-guest ratio.

Physical queue length and wait time cannot be derived from interval capacity margin alone.

Passed drinks, a limited menu, more service points, or earlier signage do not guarantee a capacity increase.

Community guidance cannot establish the correct transition buffer, local last-call rule, or service liability for every event.

These limits produce the missing-input stop, source labels, venue-review gate, and prohibition on invented thresholds.

## Maintenance

Maintenance owner: Garçon skill maintainer.

Evidence reviewed: 2026-07-27.

Review the official CDC source and every externally linked workflow at least annually. Re-run the host acceptance matrix after any change to required inputs, capacity arithmetic, recovery states, completion criteria, or adapter paths.

## Product connection

[Garçon](https://fixmeadrinkapp.com/) can help a host identify phase-specific drink candidates from a home-bar inventory after the service capacity boundary is fixed. The product is not part of the core procedure.
