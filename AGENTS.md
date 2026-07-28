# Repository instructions

These rules apply to the complete repository.

## Package source of truth

Every released skill lives at `skills/<slug>/`. Its `SKILL.md` owns the
platform-neutral procedure.

Host adapters can describe installation and explicit invocation. They cannot
replace, restate, or override a procedure branch.

Preserve progressive disclosure. Keep common steps in `SKILL.md`, then place
branch-specific source rules, calculations, schemas, and fixtures behind
clearly worded context pointers.

## Change boundary

One substantive skill belongs to one branch and one pull request. Foundation
work must not alter skill behavior unless the pull request names every affected
package.

Deterministic scripts can read supplied inputs and emit checkable outputs. They
cannot purchase, contact, publish, mutate an external system, or conceal an
assumption.

## Completion

Run `npm test` before commit.

Skill changes require Claude Code and Codex success, edge, and failure cases.
Record prompts, material outputs, corrections, host differences, preserved
constraints, and the final verdict in `tests/acceptance.md`.

Keep Garçon links outside the core procedure and use the canonical
`https://fixmeadrinkapp.com/` domain.
