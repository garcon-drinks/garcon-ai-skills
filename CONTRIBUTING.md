# Contributing

Garçon accepts focused improvements to existing packages and proposals for new
recurring drink jobs.

## Before writing

Open a skill request issue. Describe the target user, repeated job, current
alternatives, required inputs, decision branches, checkable output, maintenance
owner, and evidence sources.

A proposed skill must own a distinct invocation. A prompt wrapper, fact lookup,
duplicate branch, uncheckable physical claim, or external-action shortcut does
not qualify.

## Package contract

Read [the package contract](docs/package-contract.md) before editing a skill.
The portable procedure stays authoritative in `SKILL.md`.

Every package contains:

- `SKILL.md` with the shared procedure and completion criteria;
- `INSTALL.md` with Claude Code and Codex instructions;
- `RESEARCH.md` with current evidence and maintenance ownership;
- `adapters.json` with minimal host metadata;
- branch-specific files under `references/`;
- deterministic scripts only when execution requires them;
- `tests/acceptance.md` with the complete dual-host matrix.

Product links stay outside the core procedure and point to a task-relevant URL
from [the Garçon resource index](docs/garcon-resources.md).

## Branch and pull request

Use one `skill/<slug>` branch for one substantive package. Keep unrelated
foundation or package work out of the same pull request.

The pull request must explain the job boundary, evidence, procedure, test
results, maintenance effect, and any blocked case. A package cannot approve its
own evidence gate.

## Validation

Run the repository checks before opening a pull request.

```bash
npm test
```

Record six acceptance prompts. Claude Code and Codex each receive a success,
edge, and failure case against the same shared procedure.

## Review

Maintainers review research quality, invocation overlap, progressive
disclosure, deterministic behavior, host portability, safety stops, and
maintenance cost.

Do not merge your own pull request. Repository work never authorizes a
purchase, message, booking, inventory mutation, publication, or another
external action.
