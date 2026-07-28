# Install cocktail cost per serve

Copy the complete package for either host.

## Claude Code

```bash
cp -R skills/cocktail-cost-per-serve .claude/skills/cocktail-cost-per-serve
```

Use `~/.claude/skills/cocktail-cost-per-serve` for a user-level install.

## Codex

```bash
cp -R skills/cocktail-cost-per-serve .agents/skills/cocktail-cost-per-serve
```

Use `~/.agents/skills/cocktail-cost-per-serve` for a user-level install.

Both hosts share this explicit request.

```text
Use the cocktail-cost-per-serve skill to audit this recipe from my supplied costs.
```

Verify the deterministic calculator from the package directory.

```bash
python3 -m unittest discover -s tests -v
```

The package passes when complete costs reconcile and a missing ingredient price
prevents a final per-serve total.
