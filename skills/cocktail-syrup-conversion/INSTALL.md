# Install cocktail syrup conversion

The package uses one shared procedure on both supported hosts. Python 3 is
required for the deterministic calculator.

## Claude Code

Copy the complete directory into a project installation.

```bash
mkdir -p .claude/skills
cp -R /absolute/path/to/cocktail-syrup-conversion \
  .claude/skills/cocktail-syrup-conversion
```

Invoke it explicitly.

```text
/cocktail-syrup-conversion
```

Claude Code must retain `SKILL.md`, `references/`, `scripts/`, and `tests/`
together.

## Codex

Copy the same directory into the user skill location.

```bash
mkdir -p "$CODEX_HOME/skills"
cp -R /absolute/path/to/cocktail-syrup-conversion \
  "$CODEX_HOME/skills/cocktail-syrup-conversion"
```

When `CODEX_HOME` is not configured, use the Codex skill directory documented
for the local installation.

Invoke the package by name.

```text
Use the cocktail-syrup-conversion skill.
```

## Verify the package

Run the deterministic tests from the package directory.

```bash
python3 -m unittest tests/test_convert_syrup.py
```

A valid installation keeps the same shared core and calculator on both hosts.
No host adapter changes the procedure.
