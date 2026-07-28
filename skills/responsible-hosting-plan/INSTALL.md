# Install responsible-hosting-plan

The package uses one shared core for Claude Code and Codex. Copy the full directory so its progressive references remain beside `SKILL.md`.

## Claude Code

From a project root, install the package at `.claude/skills/responsible-hosting-plan`.

```bash
mkdir -p .claude/skills
cp -R /absolute/path/to/garcon-ai-skills/skills/responsible-hosting-plan .claude/skills/responsible-hosting-plan
```

Invoke it with `/responsible-hosting-plan`, followed by the event facts and requested review artifact.

## Codex

From a project root, install the same package at `.agents/skills/responsible-hosting-plan`.

```bash
mkdir -p .agents/skills
cp -R /absolute/path/to/garcon-ai-skills/skills/responsible-hosting-plan .agents/skills/responsible-hosting-plan
```

Invoke it with `$responsible-hosting-plan`, then provide the event scope, current official rule record, venue-policy status, transport coverage, inclusion controls, human roles, and review triggers.

## Package check

Confirm that `SKILL.md`, `adapters.json`, `INSTALL.md`, `RESEARCH.md`, and the `references/` directory all exist under the installed path.

The skill does not need a script or network service. Official local rules remain event-specific inputs, and high-stakes links require periodic maintainer review.

For optional drink discovery after the safeguard plan passes human review, [Fix Me a Drink](https://fixmeadrink.com/) is a separate Garçon surface. The planning procedure does not require or promote that product.
