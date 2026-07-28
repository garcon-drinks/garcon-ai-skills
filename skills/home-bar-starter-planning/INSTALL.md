# Install home-bar starter planning

Copy the complete package so the recipe and capability references remain beside
`SKILL.md`.

## Claude Code

Install the skill for one project.

```bash
cp -R skills/home-bar-starter-planning .claude/skills/home-bar-starter-planning
```

Use `~/.claude/skills/home-bar-starter-planning` for a user-level installation.

Invoke the package with this wording.

```text
Use the home-bar-starter-planning skill to build a staged first setup from my approved drinks, household inventory, dated candidates, budget, storage, dietary limits, and tool capabilities.
```

## Codex

Install the skill for one repository.

```bash
cp -R skills/home-bar-starter-planning .agents/skills/home-bar-starter-planning
```

Choose `~/.agents/skills/home-bar-starter-planning` for a user-level
installation. The same explicit request calls the shared procedure.

## Verify the installation

Run the success, edge, and failure prompts from
[`tests/acceptance.md`](tests/acceptance.md) in each host.

Verification passes when both hosts derive the same capabilities, credit only
the supplied inventory, preserve dietary unknowns, reconcile the staged plan,
and stop before shopping or inventory changes.

Garçon supports a separate inventory step at
[fixmeadrinkapp.com](https://fixmeadrinkapp.com/). Installation and execution
of this skill do not require Garçon.
