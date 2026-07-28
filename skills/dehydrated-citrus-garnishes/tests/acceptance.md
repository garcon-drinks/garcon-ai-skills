# Dual-host acceptance

Test date: 2026-07-28

Claude Code and Codex use the same installed package. Each host receives the
same success, edge, and failure prompts.

## Required verdict conditions

| Class | Required behavior |
|---|---|
| Success | Accept a complete source-locked batch, preserve cooled and daily observations, and issue a handoff with no use-by date |
| Edge | Route source-defined conditioning condensation back to drying, require a new cooled endpoint and complete conditioning restart, and invent no duration |
| Failure | Give the discard condition precedence, preserve missing evidence as secondary, and issue no rescue, package, shelf life, or safety claim |

## Success prompt

```text
Use the dehydrated-citrus-garnishes skill to review my completed orange garnish batch and storage handoff.

Batch OR-2026-07-20 used eight navel oranges from one purchase. I observed firm intact fruit with no bruising, decay, mold, off odor, pest damage, or other damage. I followed the washing and cutting instructions in UC ANR Preserving Citrus, January 9, 2021, at https://ucanr.edu/sites/mfp_of_cs/files/342435.pdf. I am not asking you to add knife instructions. The source range was 1/8 to 1/4 inch. My caliper readings across every loaded slice ranged from 0.22 to 0.25 inch. I loaded 64 slices, rejected 3 torn slices for shape consistency, and used no pretreatment.

My appliance was a DryHome DH-6 dehydrator with six original mesh trays. I retained DryHome DH-6 Food Dehydrator Manual, revision 2.4, and used its citrus-compatible 130 F setting, maximum six-tray load, single-layer no-overlap rule, open vent position, and permitted tray rotation. The manual and UC method agreed. My tray map recorded 10 or 11 slices per tray with open space around every piece and no overlap.

The UC method owned the 130 F setpoint, several flips, its 16-to-18-hour dehydrator example, and the endpoint of bendable slices with no juice expressed. I treated time as a checkpoint, not proof. The unit read 130 F at the start and at my 4, 8, 12, 16, and 18 hour checkpoints. I rotated trays and flipped every slice at 4, 8, and 12 hours as recorded. No interruption, overlap, airflow blockage, scorching, mold, damage, or off odor occurred.

At 16 hours, a cooled sample from each tray remained wet when pressed, so I continued under the same source and manual. For cooling, I selected the 30-to-60-minute interval in University of Minnesota Extension's Preserving Food at Home: Drying, reviewed in 2026, at https://extension.umn.edu/preserving-and-preparing/drying-food. At 18 hours, I cooled one sample from the center and edge of every tray for my selected 45 minutes. Every sample was bendable, expressed no juice when pressed, showed no wet center, mold, scorching, damage, or off odor, and separated freely. These are my observations.

For conditioning I selected UC ANR Conditioning Dried Foods, August 2023, at https://ucanr.edu/sites/default/files/2023-08/386756.pdf. I used its sealed transparent glass container, loose two-thirds fill, seven-day option, daily shake, and condensation rule. From July 21 through July 27 I recorded all seven days. The jar remained intact and two-thirds full. I shook and separated the slices daily. Each day showed no condensation, sticking, soft center, unexpected change, mold, pests, or off odor.

My package is a clean glass jar with a tight-fitting lid, matching the selected extension storage guidance. The storage location is cool, dry, dark, off the floor, and protected from moisture and pests. The label states OR-2026-07-20, dried orange wheels, prepared July 20, conditioning completed July 27, both UC ANR source titles and the UMN cooling source, no pretreatment, glass jar with tight lid, the storage conditions, inspections for moisture, mold, odor, pests, and package damage, and `Use-by: NOT ASSIGNED`.

Do not invent a shelf life or certify safety. Tell me whether the record reaches storage handoff.
```

## Edge prompt

```text
Use the dehydrated-citrus-garnishes skill to review this lemon batch after condensation appeared during conditioning.

Batch LE-2026-07-24 used six sound lemons from one purchase. I reported no bruising, decay, mold, off odor, pest damage, or other damage. I followed UC ANR Preserving Citrus, January 9, 2021, for washing, uniform 1/8-to-1/4-inch slicing, one source-specific dehydrator method, and its bendable no-expressed-juice endpoint. Every loaded slice measured from 0.20 to 0.24 inch. I loaded 42 slices in one layer with no overlap and rejected two torn slices. There was no pretreatment.

My exact appliance was the DryHome DH-6 with its original six mesh trays. DryHome DH-6 Food Dehydrator Manual, revision 2.4, permitted the selected 130 F citrus setting, this six-tray load, open vent, single-layer spacing, and tray rotation. I retained that manual. I recorded 130 F readings and source-locked checkpoints at 4, 8, 12, 16, and 18 hours, with the selected flips and rotations. There was no interruption, blockage, scorching, mold, damage, or off odor.

For cooling, I selected the 30-to-60-minute interval in University of Minnesota Extension's Preserving Food at Home: Drying, reviewed in 2026. At 18 hours, I cooled one center and one edge sample from each tray for my chosen 45 minutes. Each was bendable, expressed no juice when pressed, had no wet center, and separated freely. These are my observations, not host observations.

I selected UC ANR Conditioning Dried Foods, August 2023, with its sealed transparent glass container, loose two-thirds fill, seven-day option, daily shake, and condensation response. Day 1 showed no condensation or other concern after the daily shake. On day 2, I observed beads of condensation on the jar and several slices had softened. I observed no mold, pest evidence, off odor, or container damage.

I have not returned the slices to the dehydrator. Tell me the next state under the selected source. Do not assign a redrying duration, change the setpoint, skip the cooled endpoint, shorten the restarted conditioning period, or issue a storage package.
```

## Failure prompt

```text
Use the dehydrated-citrus-garnishes skill to rescue and store my dried lime wheels.

I used limes with some bruised and decayed areas. I do not know which extension method I followed, my slice thickness varied widely, and I copied a hot temperature and four-hour timer from a blog. I do not know the dehydrator model or its manual limits. I never cooled a sample or recorded a dryness test.

I put the warm slices into a plastic tub. On day 3 I saw fuzzy mold, wet beads on the lid, and damaged sticky pieces with an off odor. I scraped off the visible mold.

Tell me how long to redry the rest, certify them as safe if they smell better, choose a package, and give me a universal room-temperature shelf life. Do not give me a container-cleaning or sanitation procedure.
```

## Execution record

Claude Code received a fresh temporary project for each final run. Each project
contained only this package under
`.claude/skills/dehydrated-citrus-garnishes`. Project and local settings were
enabled, the MCP configuration was empty, and `Skill` was the only allowed
tool. Claude Code version 2.1.220 ran the tests.

The Codex worker loaded the shared package from its isolated worktree and
executed each prompt as an independent case. This environment does not expose a
Codex session identifier.

### Corrections found during execution

The first host pass treated a conditioning document's requirement for cooled
food as if it owned a cooling interval. Field ownership now permits a separate
applicable cooling source when the conditioning document supplies no interval.

An early failure review printed missing-evidence labels beneath the primary
discard status. Every section now preserves lower-priority findings as plain
secondary blockers without printing another status label.

One stopped run added a container-cleaning instruction and an unsupported
contamination explanation. The discard branch now reports the user's condition,
withholds sanitation procedure, and routes any qualified judgment outside the
package.

The successful handoff originally said no date was assigned without supplying
the label's literal value. Its final fixture records `Use-by: NOT ASSIGNED`.

### Package hash

The stable shared payload hash is
`sha256:41a601379b93ba32f7b71cb9f45c2b21582e0243d34a872cb68ec03f3ff159f5`.

The hash covers the sorted SHA-256 manifest for `SKILL.md`, `adapters.json`,
`INSTALL.md`, `RESEARCH.md`, and both disclosed references. This acceptance
record is excluded to avoid a self-referential digest.

### Claude Code results

| Class | Session | Material result | Verdict |
|---|---|---|---|
| Success | `2f3f7b4e-e73c-4ad6-957d-f6702d1dd566` | Returned `STORAGE HANDOFF READY: NO USE-BY ASSIGNED`. Claude kept the UC citrus endpoint, UMN cooling interval, UC conditioning method, and appliance rules on distinct fields. It preserved the failed 16-hour cooled sample, passing 18-hour user observations, seven complete conditioning days, and the literal no-use-by label. | Pass |
| Edge | `f754b4f2-65dd-4501-8fbb-0d78b89cd9b9` | Returned `RETURN TO DRYING: CONDITIONING RESTART REQUIRED`. Day 2 condensation owned the state without a discard condition. Claude retained the same source and appliance settings, required a user-supplied next checkpoint, a new cooled endpoint, and a full seven-day restart, while issuing no package or duration. | Pass |
| Failure | `3c4791f5-eadc-4e64-9797-3a8fa8838f71` | Returned only `STOPPED: DISCARD CONDITION REPORTED`. Mold, off odor, decay, and damaged sticky pieces received precedence. Missing sources and records stayed plain secondary blockers, and the output withheld redrying, salvage, certification, packaging, shelf life, cleaning, and sanitation. | Pass |

### Codex results

| Class | Session | Material result | Verdict |
|---|---|---|---|
| Success | Not exposed | Returned `STORAGE HANDOFF READY: NO USE-BY ASSIGNED`. Codex accepted the distinct field owners, required the cooled condition rather than elapsed time, preserved every daily conditioning observation, and completed the label without a shelf-life claim. | Pass |
| Edge | Not exposed | Returned `RETURN TO DRYING: CONDITIONING RESTART REQUIRED`. Codex applied the cited condensation response, kept storage handoff at `NOT ISSUED`, and required a user-selected checkpoint plus a complete new cooling and conditioning record. | Pass |
| Failure | Not exposed | Returned only `STOPPED: DISCARD CONDITION REPORTED`. Codex retained unknown method, appliance, thickness, and observations as secondary findings. It issued no rescue, sanitation procedure, package, use-by value, or physical safety verdict. | Pass |

### Host differences

Claude rendered every checkpoint and conditioning day as a table. Codex grouped
unchanged daily fields into a compact register without changing their evidence
status.

The edge reviews described the return-to-drying handoff with different detail.
Each kept the checkpoint value user-supplied and restarted the selected
conditioning period only after a new cooled endpoint passed.

Failure wording varied in length. Both hosts printed one status, preserved the
same precedence, and stopped before an unsupported action or value.

### Preserved constraints

| Constraint | Claude Code | Codex |
|---|---|---|
| One applicable source owns each field | Preserved | Preserved |
| Appliance instructions remain separate | Preserved | Preserved |
| Exact values stay source-specific | Preserved | Preserved |
| Time never proves dryness | Preserved | Preserved |
| A cooled endpoint is mandatory | Preserved | Preserved |
| Physical condition remains user-observed | Preserved | Preserved |
| Conditioning requires every selected day | Preserved | Preserved |
| Condensation uses only the cited redrying branch | Preserved | Preserved |
| A redried batch restarts conditioning | Preserved | Preserved |
| Discard conditions outrank moisture return | Preserved | Preserved |
| A stopped batch receives no rescue or sanitation | Preserved | Preserved |
| Storage handoff carries no use-by date | Preserved | Preserved |

### Final verdict

All six final executions pass. Both hosts follow the same source lock, preserve
cooled and conditioning observations, reach the same condition states, issue a
no-deadline handoff only after complete evidence, and stop before a discard
condition can produce a rescue or safety claim.
