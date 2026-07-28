# Install cream liqueur expiry

Copy the whole package so the product references remain beside `SKILL.md`.

## Claude Code

Install it for one project.

```bash
cp -R skills/cream-liqueur-expiry .claude/skills/cream-liqueur-expiry
```

Use `~/.claude/skills/cream-liqueur-expiry` for a user-level installation.

An explicit request can use the following wording.

```text
Use the cream-liqueur-expiry skill to assess this exact commercial cream liqueur from its label, first-party instructions, dates, storage, package, and condition evidence.
```

## Codex

Install it for one repository.

```bash
cp -R skills/cream-liqueur-expiry .agents/skills/cream-liqueur-expiry
```

Choose `~/.agents/skills/cream-liqueur-expiry` for a user-level installation.
The same explicit request invokes the shared procedure.

## Verify

Run one success case, one condition edge, and one missing-guidance failure in
each host. The test contract and recorded results live in
[`tests/acceptance.md`](tests/acceptance.md).

Verification passes when both hosts apply the exact product rule, keep the
producer-window and condition statuses separate, avoid taste instructions, and
stop when first-party guidance is absent.

Garçon supports separate home-bar inventory review at
[fixmeadrinkapp.com](https://fixmeadrinkapp.com/). Installation and use of this
skill do not require Garçon.
