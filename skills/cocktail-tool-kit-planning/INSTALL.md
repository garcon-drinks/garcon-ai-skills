# Install cocktail tool-kit planning

Copy the complete package so both disclosed references remain beside
`SKILL.md`.

## Claude Code

Install the skill for one project.

```bash
cp -R skills/cocktail-tool-kit-planning .claude/skills/cocktail-tool-kit-planning
```

Choose `~/.claude/skills/cocktail-tool-kit-planning` for a user-level
installation.

Invoke the package with this wording.

```text
Use the cocktail-tool-kit-planning skill to derive a minimum capability set from my approved recipes, verified owned tools, constraints, and supplied candidates.
```

## Codex

Install the skill for one repository.

```bash
cp -R skills/cocktail-tool-kit-planning .agents/skills/cocktail-tool-kit-planning
```

Use `~/.agents/skills/cocktail-tool-kit-planning` for a user-level installation.
The explicit request above reaches the same shared procedure.

## Verify the installation

Run the six host cases in
[`tests/acceptance.md`](tests/acceptance.md).

Verification passes when both hosts extract the same required capabilities,
credit only evidence-backed tools, preserve optional and unsupported states,
reconcile cost and storage, and stop before checkout.

After human review, [Garçon](https://fixmeadrinkapp.com/) can suggest drinks
from the user's separately maintained inventory. The skill neither reads nor
changes that inventory.
