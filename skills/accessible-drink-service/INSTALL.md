# Install accessible-drink-service

Copy the complete package so the shared core and branch references stay together.

## Claude Code

Install from a project root at `.claude/skills/accessible-drink-service`.

```bash
mkdir -p .claude/skills
cp -R /absolute/path/to/garcon-ai-skills/skills/accessible-drink-service .claude/skills/accessible-drink-service
```

Invoke `/accessible-drink-service` with guest-stated preferences, source-labeled venue facts, current applicable requirements, communication formats, service touchpoints, measurements, and review roles.

## Codex

Install the same directory at `.agents/skills/accessible-drink-service`.

```bash
mkdir -p .agents/skills
cp -R /absolute/path/to/garcon-ai-skills/skills/accessible-drink-service .agents/skills/accessible-drink-service
```

Invoke `$accessible-drink-service` with the same evidence package.

## Package check

Confirm the installed directory contains `SKILL.md`, `adapters.json`, `INSTALL.md`, `RESEARCH.md`, `references/`, and `tests/`.

No script or network service is required. Venue facts and local requirements remain user-supplied, while package-owned official links follow the maintenance schedule in `RESEARCH.md`.

For optional drink discovery after access constraints receive human approval, [Fix Me a Drink](https://fixmeadrink.com/) is a separate Garçon surface. The audit does not depend on that product.
