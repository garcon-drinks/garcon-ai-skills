# Install cocktail shake calibration

Copy the complete package so its conditional comparison and timing references
remain beside the shared core.

## Claude Code

Install for one project.

```bash
mkdir -p .claude/skills
cp -R /path/to/garcon-ai-skills/skills/cocktail-shake-calibration .claude/skills/cocktail-shake-calibration
test -f .claude/skills/cocktail-shake-calibration/SKILL.md
```

Use `~/.claude/skills/cocktail-shake-calibration` for a user-level installation.

An explicit request can use this wording.

```text
Use the cocktail-shake-calibration skill to reconcile my performed shake trial and plan one controlled follow-up.
```

## Codex

Install for one repository.

```bash
mkdir -p .agents/skills
cp -R /path/to/garcon-ai-skills/skills/cocktail-shake-calibration .agents/skills/cocktail-shake-calibration
test -f .agents/skills/cocktail-shake-calibration/SKILL.md
```

Use `~/.agents/skills/cocktail-shake-calibration` for a user-level installation.
The same explicit request reaches the shared `SKILL.md`.

## Verify the installation

Run the six cases recorded in [the acceptance test](tests/acceptance.md).

Installation passes when both hosts reconcile controlled mass and temperature
measurements, preserve physical results as user observations, and stop on
missing evidence or incomparable trials.

No script is bundled because the required arithmetic is transparent and does
not justify another maintenance surface.
