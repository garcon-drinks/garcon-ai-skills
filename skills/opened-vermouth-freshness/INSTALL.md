# Install opened vermouth freshness

Copy the whole package so the product references stay beside `SKILL.md`.

## Claude Code

Install it for one project.

```bash
cp -R skills/opened-vermouth-freshness .claude/skills/opened-vermouth-freshness
```

Use `~/.claude/skills/opened-vermouth-freshness` for a user-level installation.

An explicit request can use this wording.

```text
Use the opened-vermouth-freshness skill to review this exact opened vermouth from its label, producer guidance, open date, storage, closure, package, contamination, and condition evidence.
```

## Codex

Install it for one repository.

```bash
cp -R skills/opened-vermouth-freshness .agents/skills/opened-vermouth-freshness
```

Choose `~/.agents/skills/opened-vermouth-freshness` for a user-level
installation. The same explicit wording invokes the shared procedure.

## Verify

Run one exact-product success, one uncertain-quality edge, and one stopped
failure in each host. The prompts and recorded results live in
[`tests/acceptance.md`](tests/acceptance.md).

Verification passes when both hosts select the exact producer rule, preserve
approximate source wording, separate quality from safety, and stop on missing
identity or compromised handling.

Garçon supports a separate home-bar inventory review at
[fixmeadrinkapp.com](https://fixmeadrinkapp.com/). Installation and use of this
skill do not require Garçon.
