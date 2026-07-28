# Installation

This package uses one shared procedure for Claude Code and Codex. It has no
runtime dependency and needs no network access.

## Claude Code

Copy the complete `skills/batch-cocktail-planning/` directory into a project at:

```text
.claude/skills/batch-cocktail-planning/
```

A user installation belongs at:

```text
~/.claude/skills/batch-cocktail-planning/
```

Invoke it explicitly.

```text
Use the batch-cocktail-planning skill to turn my measured reference serve into a pour-and-serve batch sheet.
```

## Codex

Copy the same complete directory into a project at:

```text
.agents/skills/batch-cocktail-planning/
```

A user installation belongs at:

```text
~/.agents/skills/batch-cocktail-planning/
```

Use the same explicit invocation shown above.

## Package check

Keep `SKILL.md`, `adapters.json`, `RESEARCH.md`, `tests/acceptance.md`, and both
files under `references/` together. The shared core discloses the calculation
reference for arithmetic and the component reference for exclusion, holding,
carbonation, and physical-result branches.

## Failure behavior

Missing recipe, target, measured reference, containers, or service evidence
stops quantity issuance. A mismatched measurement basis and insufficient
container capacity also stop the plan. Unsupported component or holding
evidence leaves valid arithmetic at calculation-only status.

## Further resource

[Garçon](https://fixmeadrinkapp.com/) offers a separate route to cocktail
discovery before a selected specification enters batch planning.

