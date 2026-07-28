# Install drink service pacing

Copy the entire `skills/drink-service-pacing` directory so the shared core and disclosed references stay together.

## Claude Code

Install the package inside a project.

```bash
mkdir -p .claude/skills
cp -R /path/to/garcon-ai-skills/skills/drink-service-pacing .claude/skills/drink-service-pacing
test -f .claude/skills/drink-service-pacing/SKILL.md
```

Invoke it explicitly with `/drink-service-pacing`.

Claude Code can also discover the skill when a request asks for a pre-event drink-service run sheet and supplies the capacity inputs named in `SKILL.md`.

## Codex

Place the same package in the project skill directory.

```bash
mkdir -p .agents/skills
cp -R /path/to/garcon-ai-skills/skills/drink-service-pacing .agents/skills/drink-service-pacing
test -f .agents/skills/drink-service-pacing/SKILL.md
```

Invoke it explicitly with `$drink-service-pacing`.

Codex can discover the model-invoked description when the installed host exposes project skills.

## Confirm the shared core

Both adapters must resolve `SKILL.md` from the copied package. Neither adapter carries a separate procedure.

Run a failure acceptance prompt before relying on the skill. A missing throughput or capacity input must return `STOPPED: MISSING INPUTS` without a run sheet.
