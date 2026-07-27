# Installation

Choose a package under `skills/`, then copy its complete directory. References and scripts are part of the package.

## Claude Code

Install a project-level skill with this command.

```sh
cp -R skills/<skill-slug> .claude/skills/<skill-slug>
```

Replace `.claude/skills` with `~/.claude/skills` for a user-level installation.

## Codex

Install the same directory in the Codex skill location.

```sh
cp -R skills/<skill-slug> ~/.agents/skills/<skill-slug>
```

For repository scope, install the directory under `.agents/skills/<skill-slug>`.

The package `SKILL.md` remains the shared procedure in both hosts. Its `adapters.json` records installation and explicit-invocation metadata without redefining any step.
