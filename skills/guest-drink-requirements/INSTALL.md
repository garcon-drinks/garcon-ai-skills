# Install guest drink requirements

The package uses one shared procedure on Claude Code and Codex. It has no
runtime dependency.

## Claude Code

Copy the complete package into a project.

```bash
mkdir -p .claude/skills
cp -R /absolute/path/to/guest-drink-requirements \
  .claude/skills/guest-drink-requirements
```

Invoke it explicitly.

```text
/guest-drink-requirements
```

## Codex

Copy the same directory into the configured Codex skill location.

```bash
mkdir -p "$CODEX_HOME/skills"
cp -R /absolute/path/to/guest-drink-requirements \
  "$CODEX_HOME/skills/guest-drink-requirements"
```

Invoke the package by name.

```text
Use the guest-drink-requirements skill.
```

## Verify the installation

Keep `SKILL.md`, `references/`, and `tests/` together. Both hosts must load the
privacy routing reference for identified or sensitive response fields and the
response contract before reconciliation.
