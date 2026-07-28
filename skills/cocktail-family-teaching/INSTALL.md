# Install cocktail family teaching

Copy the complete package so the taxonomy and exercise references stay beside
the shared core.

## Claude Code

Install for one project.

```bash
mkdir -p .claude/skills
cp -R /path/to/garcon-ai-skills/skills/cocktail-family-teaching .claude/skills/cocktail-family-teaching
test -f .claude/skills/cocktail-family-teaching/SKILL.md
```

Use `~/.claude/skills/cocktail-family-teaching` for a user-level installation.

An explicit request can use this wording.

```text
Use the cocktail-family-teaching skill to teach one source-defined cocktail family and verify my classifications.
```

## Codex

Install for one repository.

```bash
mkdir -p .agents/skills
cp -R /path/to/garcon-ai-skills/skills/cocktail-family-teaching .agents/skills/cocktail-family-teaching
test -f .agents/skills/cocktail-family-teaching/SKILL.md
```

Use `~/.agents/skills/cocktail-family-teaching` for a user-level installation.
The same explicit request reaches the shared `SKILL.md`.

## Verify the installation

Run the six cases recorded in [the acceptance test](tests/acceptance.md).

Installation passes when both hosts keep classifications tied to one disclosed
source, grade reasons separately from labels, remediate boundary errors, and
stop when the taxonomy or evidence cards are incomplete.

No script is bundled. The lesson uses transparent evidence tables and direct
two-point scoring without a separate execution surface.
