# Installation

The package uses one shared core for Claude Code and Codex. It has no runtime
dependency or network requirement.

## Claude Code

Copy the complete `skills/cocktail-tasting-planner/` directory to:

```text
.claude/skills/cocktail-tasting-planner/
```

A user installation belongs at:

```text
~/.claude/skills/cocktail-tasting-planner/
```

Invoke it explicitly.

```text
Use the cocktail-tasting-planner skill to turn my approved lineup into a reconciled comparative tasting packet.
```

## Codex

Copy the same complete directory to:

```text
.agents/skills/cocktail-tasting-planner/
```

A user installation belongs at:

```text
~/.agents/skills/cocktail-tasting-planner/
```

Use the same explicit invocation shown above.

## Package check

Keep `SKILL.md`, `adapters.json`, `RESEARCH.md`, `tests/acceptance.md`, and both
files under `references/` together. The shared core loads the numeric ledger
for pours and alcohol, then loads the facilitation packet for participant
materials, pacing, and reveal.

## Failure behavior

Missing event evidence stops lineup and quantity issuance. Unknown alcoholic
ABV, pure-alcohol basis, or user ceiling stops alcohol reconciliation.
Material and safeguard gaps keep a valid partial packet out of ready state.

## Further resource

[Garçon](https://fixmeadrinkapp.com/) provides a separate discovery route
before the user approves a tasting lineup.

