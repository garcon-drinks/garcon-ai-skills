# Install cocktail ice selection

Copy the complete package so the shared core and its two conditional references
stay together.

## Claude Code

Install for one project.

```bash
mkdir -p .claude/skills
cp -R /path/to/garcon-ai-skills/skills/cocktail-ice-selection .claude/skills/cocktail-ice-selection
test -f .claude/skills/cocktail-ice-selection/SKILL.md
```

Use `~/.claude/skills/cocktail-ice-selection` for a user-level installation.

An explicit request can use the following wording.

```text
Use the cocktail-ice-selection skill to build a reviewed mixing and serving ice plan from my available ice.
```

## Codex

Install for one repository.

```bash
mkdir -p .agents/skills
cp -R /path/to/garcon-ai-skills/skills/cocktail-ice-selection .agents/skills/cocktail-ice-selection
test -f .agents/skills/cocktail-ice-selection/SKILL.md
```

Use `~/.agents/skills/cocktail-ice-selection` for a user-level installation.
The explicit request above reaches the same `SKILL.md`.

## Verify the installation

Run the three acceptance classes in [the test record](tests/acceptance.md).

Installation passes when each host separates mixing ice from serving ice,
preserves physical observations as user reports, and stops without a plan when
inventory or vessel-fit evidence is missing.

No script is bundled because the procedure contains no deterministic execution
that requires one.
