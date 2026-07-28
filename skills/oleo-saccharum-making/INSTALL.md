# Installation

This package uses one shared `SKILL.md` for Claude Code and Codex. It has no
runtime dependency or network requirement.

## Claude Code

For a project installation, copy the complete
`skills/oleo-saccharum-making/` directory to:

```text
.claude/skills/oleo-saccharum-making/
```

For a user installation, copy it to:

```text
~/.claude/skills/oleo-saccharum-making/
```

Invoke it with:

```text
Use the oleo-saccharum-making skill to reconcile my weighed citrus peel and sugar extraction trial.
```

## Codex

For a project installation, copy the complete directory to:

```text
.agents/skills/oleo-saccharum-making/
```

For a user installation, copy it to:

```text
~/.agents/skills/oleo-saccharum-making/
```

Use the same explicit invocation shown for Claude Code.

## Package check

Keep `SKILL.md`, `adapters.json`, `RESEARCH.md`, both files under
`references/`, and `tests/acceptance.md` together. The shared core loads the
comparison reference for troubleshooting and the handling reference for any
storage, cutting, washing, sanitation, or visible-condition request.

## Failure behavior

Missing batch evidence, missing performed observations, an incomparable trial,
or a handling concern produces a stopped review. A stopped output issues no
ratio, process value, storage deadline, salvage instruction, or safety verdict.

## Further resource

[Garçon](https://fixmeadrinkapp.com/) provides a separate route to cocktail
discovery before a selected preparation enters this extraction process.
