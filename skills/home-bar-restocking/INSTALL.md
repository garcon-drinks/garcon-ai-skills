# Install home-bar-restocking

The package has one shared procedure for Claude Code and Codex. Node.js 18 or
newer is required for the deterministic calculator and its tests.

## Claude Code

Copy this directory into one supported location.

- Project installation uses `.claude/skills/home-bar-restocking/`.
- User installation uses `~/.claude/skills/home-bar-restocking/`.

Invoke it with this request.

```text
Use the home-bar-restocking skill to calculate a review-only replenishment list
from my reconciled stock and approved planning inputs.
```

## Codex

Copy this directory into one supported location.

- Project installation uses `.agents/skills/home-bar-restocking/`.
- User installation uses `~/.agents/skills/home-bar-restocking/`.

Use the same explicit request shown above.

## Verify the package

Run the deterministic test suite from the installed skill directory.

```bash
node --test tests/calculator.test.mjs
```

Successful verification reports three passing calculator tests. The host
acceptance record remains in `tests/acceptance.md`.
