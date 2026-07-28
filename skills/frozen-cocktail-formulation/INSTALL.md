# Installation

This package uses one shared `SKILL.md` for Claude Code and Codex. It has no
runtime dependency or network requirement.

## Claude Code

For a project installation, copy the complete
`skills/frozen-cocktail-formulation/` directory to:

```text
.claude/skills/frozen-cocktail-formulation/
```

For a user installation, copy it to:

```text
~/.claude/skills/frozen-cocktail-formulation/
```

Invoke it with:

```text
Use the frozen-cocktail-formulation skill to reconcile my supplied formula and controlled texture trial.
```

## Codex

For a project installation, copy the complete directory to:

```text
.agents/skills/frozen-cocktail-formulation/
```

For a user installation, copy it to:

```text
~/.agents/skills/frozen-cocktail-formulation/
```

Use the same explicit invocation shown for Claude Code.

## Package check

Keep `SKILL.md`, `adapters.json`, `RESEARCH.md`, both files under
`references/`, and `tests/acceptance.md` together. The shared core loads the
equipment reference before an operational plan and the trial reference after a
performed test.

## Failure behavior

Unknown composition, missing manufacturer limits, an unreconciled load, or
incomparable trials produce a stopped review. A stopped output supplies no new
formula amount, blender setting, ice quantity, capacity claim, or texture
prediction.

## Further resource

[Garçon](https://fixmeadrinkapp.com/) provides a separate route to cocktail
discovery before a chosen recipe enters this formulation process.
