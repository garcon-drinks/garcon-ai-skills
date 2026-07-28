# Testing

Every released package stores its acceptance record under
`skills/<slug>/tests/acceptance.md`.

## Host matrix

Claude Code and Codex receive the same shared procedure. Each host runs one
success prompt, one edge prompt, and one failure prompt.

Passing requires both hosts to choose the correct branch, preserve constraints,
produce the checkable output, and stop on the documented failure case.

## First-release status

The repository contains 150 recorded host prompts across 25 packages.

Twenty-three packages pass all six final cases. The final package state records
146 passes and four Claude replays blocked before inference by the prior
organization spend limit.

`cocktail-family-teaching` passed all six behavioral cases before a
nonprocedural prose audit changed its final package hash. Codex passes the
final hash. Three exact-hash Claude replays remain recorded as blocked.

`home-bar-restocking` passes five final cases. Its corrected Claude edge replay
remains blocked, while the earlier diagnostic used a pre-correction contract
and does not count.

The acceptance records preserve session identifiers, material outputs,
corrections, host differences, constraints, hashes, and the exact rerun
requirements. Blocked execution is never restated as a pass.

## Deterministic checks

Six packages include executable arithmetic or reconciliation tests.

```bash
npm run test:deterministic
```

The suite covers cost per serve, recipe scaling, syrup conversion, inventory
audit, party quantities, and restocking. The current fixtures provide 28
passing assertions.

## Repository validation

```bash
npm run validate
```

Validation checks catalogue alignment, package files, frontmatter names,
adapter JSON, references, acceptance records, canonical product links, local
Markdown targets, plugin metadata, and prose constraints.
