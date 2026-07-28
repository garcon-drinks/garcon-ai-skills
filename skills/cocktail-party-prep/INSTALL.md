# Install cocktail party prep

Copy the whole package so both hosts can reach the shared core and its disclosed references.

## Claude Code

Install inside one project.

```bash
mkdir -p .claude/skills
cp -R /path/to/garcon-ai-skills/skills/cocktail-party-prep .claude/skills/cocktail-party-prep
test -f .claude/skills/cocktail-party-prep/SKILL.md
```

Invoke the package with `/cocktail-party-prep`.

Claude Code can also discover it when a request asks for a backward drink-prep schedule with supplied dependencies and deadlines.

## Codex

Use the project skill directory.

```bash
mkdir -p .agents/skills
cp -R /path/to/garcon-ai-skills/skills/cocktail-party-prep .agents/skills/cocktail-party-prep
test -f .agents/skills/cocktail-party-prep/SKILL.md
```

Invoke the package with `$cocktail-party-prep`.

Codex can discover the model-invoked description when the installed host exposes project skills.

## Confirm the shared core

Both adapters resolve `SKILL.md` from the copied directory. Neither adapter carries a separate procedure.

Run the failure acceptance case before relying on the package. An unknown safe window or prerequisite duration must return `STOPPED: UNRESOLVED TASKS` without assigning a start or finish to the affected task.
