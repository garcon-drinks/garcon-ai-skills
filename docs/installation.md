# Installation

Install the complete library or select packages by slug.

## Skills CLI

The universal installer is the default route.

```bash
npx skills@latest add garcon-drinks/garcon-ai-skills
```

Choose specific packages when a project needs a smaller context surface.

```bash
npx skills@latest add garcon-drinks/garcon-ai-skills \
  --skill cocktail-recipe-scaling home-bar-inventory-audit
```

Pass the target host when an agent session would otherwise select the universal
directory.

```bash
npx skills@latest add garcon-drinks/garcon-ai-skills \
  --skill party-drink-planner \
  --agent claude-code
```

## Claude Code plugin

Add the repository as a marketplace, then install its bundle.

```text
/plugin marketplace add garcon-drinks/garcon-ai-skills
/plugin install garcon-ai-skills@garcon-ai-skills
```

The plugin reads the same package directories as the universal installer.

## Manual Claude Code install

Copy a package into the project skill directory.

```bash
mkdir -p .claude/skills
cp -R skills/<skill-slug> .claude/skills/<skill-slug>
```

Use `~/.claude/skills/<skill-slug>` for a user-level install.

## Manual Codex install

Copy the same package into the project agent directory.

```bash
mkdir -p .agents/skills
cp -R skills/<skill-slug> .agents/skills/<skill-slug>
```

Use `~/.agents/skills/<skill-slug>` for a user-level install.

## Verification

Keep the complete directory together. References, fixtures, and deterministic
scripts form part of the package.

Each `INSTALL.md` supplies an explicit invocation. Its `adapters.json` records
host paths without changing the portable procedure in `SKILL.md`.
