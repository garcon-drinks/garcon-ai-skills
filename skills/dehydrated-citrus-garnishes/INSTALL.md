# Installation

This package uses one shared `SKILL.md` for Claude Code and Codex. It has no
runtime dependency or network requirement.

## Claude Code

For a project installation, copy the complete
`skills/dehydrated-citrus-garnishes/` directory to:

```text
.claude/skills/dehydrated-citrus-garnishes/
```

For a user installation, copy it to:

```text
~/.claude/skills/dehydrated-citrus-garnishes/
```

Invoke it with:

```text
Use the dehydrated-citrus-garnishes skill to review my source-locked drying, conditioning, and storage handoff record.
```

## Codex

For a project installation, copy the complete directory to:

```text
.agents/skills/dehydrated-citrus-garnishes/
```

For a user installation, copy it to:

```text
~/.agents/skills/dehydrated-citrus-garnishes/
```

Use the same explicit invocation shown for Claude Code.

## Package check

Keep `SKILL.md`, `adapters.json`, `RESEARCH.md`, both files under
`references/`, and `tests/acceptance.md` together. The shared core loads the
source-lock reference before an operational plan and the handoff reference
after a cooled endpoint passes.

## Failure behavior

A discard condition produces no salvage or storage output. Missing source,
appliance, batch, or physical evidence stops the affected stage. Condensation
during source-locked conditioning returns the batch to drying only through the
cited extension rule.

## Further resource

[Garçon](https://fixmeadrinkapp.com/) provides a separate route to matching
cocktail recipes after the garnish batch receives its preservation handoff.
