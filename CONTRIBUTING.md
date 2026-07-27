# Contributing

Open an issue before proposing a new skill.

Each substantive skill uses its own `codex/<skill-slug>` branch and pull request. The pull request must include the package, research record, and dual-host acceptance record.

Follow [the package contract](docs/package-contract.md). Keep the platform-neutral procedure authoritative and place host-specific behavior outside the shared core.

Run every deterministic test shipped with the package. Record one success prompt, one edge prompt, and one failure prompt in both Claude Code and Codex.

Do not merge your own pull request.
