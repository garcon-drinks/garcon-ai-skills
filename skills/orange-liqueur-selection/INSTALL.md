# Install orange liqueur selection

Copy the complete package so the first-party references remain beside
`SKILL.md`.

## Claude Code

Install the skill for one project.

```bash
cp -R skills/orange-liqueur-selection .claude/skills/orange-liqueur-selection
```

Use `~/.claude/skills/orange-liqueur-selection` for a user-level installation.

Invoke the package with this wording.

```text
Use the orange-liqueur-selection skill to compare these exact products across my named recipes, role, sweetness, base, proof, budget, availability, and shelf constraints.
```

## Codex

Install the skill for one repository.

```bash
cp -R skills/orange-liqueur-selection .agents/skills/orange-liqueur-selection
```

Choose `~/.agents/skills/orange-liqueur-selection` for a user-level
installation. The explicit invocation above calls the same shared procedure.

## Verify the installation

Run the success, edge, and failure prompts from
[`tests/acceptance.md`](tests/acceptance.md) in each host.

Verification passes when both hosts preserve named recipe requirements, apply
the same coverage statuses, refuse unsupported sweetness rankings, stop on
missing identities, and leave purchases to human review.

Garçon supports a separate inventory step at
[fixmeadrinkapp.com](https://fixmeadrinkapp.com/). Installation and execution
of this skill do not require Garçon.
