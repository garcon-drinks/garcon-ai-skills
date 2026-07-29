<p align="center">
  <a href="https://fixmeadrinkapp.com/">
    <img src="./assets/garcon-ai-skills.png" alt="Garçon AI skills, 25 curated cocktail skills available for AI agents" width="100%">
  </a>
</p>

<p align="center">
  <strong>Research-grounded agent skills for better cocktails, smarter home bars, and calmer hosting.</strong>
</p>

<p align="center">
  <a href="https://apps.apple.com/us/app/gar%C3%A7on-cocktail-recipes/id6761861723">
    <img alt="Download Garçon on the App Store" src="https://img.shields.io/badge/Download_on_the_App_Store-000000?style=for-the-badge&logo=apple&logoColor=white">
  </a>
</p>

<p align="center">
  <a href="https://github.com/garcon-drinks/garcon-ai-skills/actions/workflows/validate.yml"><img alt="Validation" src="https://github.com/garcon-drinks/garcon-ai-skills/actions/workflows/validate.yml/badge.svg"></a>
  <a href="./skills"><img alt="25 skills" src="https://img.shields.io/badge/skills-25-7257ff"></a>
  <a href="https://skills.sh/garcon-drinks/garcon-ai-skills/home-bar-inventory-audit"><img alt="Install from skills.sh" src="https://img.shields.io/badge/Install_from-skills.sh-111827"></a>
  <a href="./docs/testing.md"><img alt="150 acceptance prompts" src="https://img.shields.io/badge/acceptance%20prompts-150-111827"></a>
  <a href="./LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-22c55e"></a>
</p>

<p align="center">
  <a href="#install-in-30-seconds">Install</a> ·
  <a href="#skill-catalogue">Skills</a> ·
  <a href="./docs/research-method.md">Research</a> ·
  <a href="./docs/testing.md">Testing</a> ·
  <a href="./CONTRIBUTING.md">Contribute</a> ·
  <a href="https://apps.apple.com/us/app/gar%C3%A7on-cocktail-recipes/id6761861723">iPhone app</a> ·
  <a href="https://fixmeadrinkapp.com/">Garçon</a>
</p>

## What this is

Garçon AI skills turn recurring cocktail and home-bar jobs into portable,
reviewable procedures for Claude Code and Codex.

Every package begins with a real user job. The shared `SKILL.md` owns the
procedure, branch references load only when needed, deterministic scripts
handle exact arithmetic, and acceptance records show how both hosts respond to
success, edge, and failure cases.

The first release contains 25 skills selected from 100 scored opportunities.
Each package carries its research record, maintenance boundary, host adapters,
installation notes, and test evidence.

## Install in 30 seconds

The [skills CLI](https://skills.sh/) installs the complete library or any
selected package.

```bash
npx skills@latest add garcon-drinks/garcon-ai-skills
```

List the available packages before choosing.

```bash
npx skills@latest add garcon-drinks/garcon-ai-skills --list
```

Install selected skills by slug.

```bash
npx skills@latest add garcon-drinks/garcon-ai-skills \
  --skill cocktail-recipe-scaling party-drink-planner home-bar-inventory-audit
```

Claude Code also supports the native plugin bundle.

```text
/plugin marketplace add garcon-drinks/garcon-ai-skills
/plugin install garcon-ai-skills@garcon-ai-skills
```

[Installation details](./docs/installation.md) cover project installs, user
installs, manual copying, and explicit invocation for both hosts.

## Skill catalogue

<!-- CATALOG:START -->
### home bar

Inventory, bottle, freshness, and equipment decisions.

| Skill | Job |
|---|---|
| [`home-bar-inventory-audit`](./skills/home-bar-inventory-audit/SKILL.md) | Reconcile recorded inventory with supplied bottle observations. |
| [`home-bar-starter-planning`](./skills/home-bar-starter-planning/SKILL.md) | Build a constrained starter lineup from approved drinks and capabilities. |
| [`orange-liqueur-selection`](./skills/orange-liqueur-selection/SKILL.md) | Compare orange liqueurs by recipe role and declared constraints. |
| [`opened-vermouth-freshness`](./skills/opened-vermouth-freshness/SKILL.md) | Assess opened vermouth against exact producer guidance. |
| [`cream-liqueur-expiry`](./skills/cream-liqueur-expiry/SKILL.md) | Assess cream liqueur expiry from product-specific evidence. |
| [`cocktail-tool-kit-planning`](./skills/cocktail-tool-kit-planning/SKILL.md) | Choose the minimum tool capabilities for approved recipes. |
| [`home-bar-restocking`](./skills/home-bar-restocking/SKILL.md) | Calculate review-only replenishment quantities from reconciled inputs. |

### planning and math

Scaling, costing, batching, quantities, and preparation schedules.

| Skill | Job |
|---|---|
| [`cocktail-cost-per-serve`](./skills/cocktail-cost-per-serve/SKILL.md) | Calculate auditable ingredient cost for one cocktail serve. |
| [`party-drink-planner`](./skills/party-drink-planner/SKILL.md) | Estimate reviewed beverage quantities for a hosted event. |
| [`cocktail-recipe-scaling`](./skills/cocktail-recipe-scaling/SKILL.md) | Scale a supplied recipe to a target count or liquid yield. |
| [`batch-cocktail-planning`](./skills/batch-cocktail-planning/SKILL.md) | Plan a still spirit-forward batch from a measured reference serve. |
| [`drink-service-pacing`](./skills/drink-service-pacing/SKILL.md) | Build a capacity-aware drink-service run sheet. |
| [`cocktail-party-prep`](./skills/cocktail-party-prep/SKILL.md) | Build a dependency-aware preparation timeline from service time. |

### technique and prep

Controlled execution, calibration, ingredient preparation, and physical trials.

| Skill | Job |
|---|---|
| [`frozen-cocktail-formulation`](./skills/frozen-cocktail-formulation/SKILL.md) | Reconcile a frozen formula with equipment and controlled trials. |
| [`oleo-saccharum-making`](./skills/oleo-saccharum-making/SKILL.md) | Make and troubleshoot citrus peel extraction by weight. |
| [`cocktail-syrup-conversion`](./skills/cocktail-syrup-conversion/SKILL.md) | Convert pure-sucrose syrup strength while preserving sugar dose. |
| [`cocktail-shake-calibration`](./skills/cocktail-shake-calibration/SKILL.md) | Calibrate one shaken recipe through controlled comparison. |
| [`cocktail-stir-calibration`](./skills/cocktail-stir-calibration/SKILL.md) | Calibrate one stirred recipe through controlled comparison. |
| [`cocktail-ice-selection`](./skills/cocktail-ice-selection/SKILL.md) | Choose mixing and serving ice from real constraints and trials. |
| [`dehydrated-citrus-garnishes`](./skills/dehydrated-citrus-garnishes/SKILL.md) | Dehydrate, condition, and hand off sliced citrus batches. |

### hosting and service

Guest requirements, service safeguards, access, and comparative tastings.

| Skill | Job |
|---|---|
| [`responsible-hosting-plan`](./skills/responsible-hosting-plan/SKILL.md) | Prepare a sourced responsible-hosting control plan. |
| [`guest-drink-requirements`](./skills/guest-drink-requirements/SKILL.md) | Normalize guest responses into constraints and planning unknowns. |
| [`cocktail-tasting-planner`](./skills/cocktail-tasting-planner/SKILL.md) | Plan a bounded comparative tasting with fair pours. |
| [`accessible-drink-service`](./skills/accessible-drink-service/SKILL.md) | Audit a pre-event drink-service journey from supplied access facts. |

### education

Source-bounded drink learning with observable mastery.

| Skill | Job |
|---|---|
| [`cocktail-family-teaching`](./skills/cocktail-family-teaching/SKILL.md) | Teach one source-defined family and verify unseen classification. |
<!-- CATALOG:END -->

## How the packages stay predictable

One platform-neutral procedure serves both hosts. Adapter files describe
installation and invocation without redefining the work.

Decision branches remain visible and testable. Missing evidence, unsafe scope,
or absent review authority produces a documented stop instead of invented
facts.

Progressive references keep the core legible. A source register, calculation
contract, safety boundary, or output schema loads only on the branch that
needs it.

Deterministic scripts appear where arithmetic requires exact execution.
Research, classification, and human review remain transparent rather than
hidden behind an unnecessary runtime.

Read the [package contract](./docs/package-contract.md) for the complete
structure.

## Explore Garçon

Mix with Garçon on iPhone, or use the web tools for quick planning,
calculations, and recipe discovery.

| Need | Garçon resource |
|---|---|
| Find drinks from bottles you own | [Cocktail by ingredients](https://fixmeadrinkapp.com/free-tools/cocktail-by-ingredients) |
| Plan beverages for a gathering | [Party drink calculator](https://fixmeadrinkapp.com/free-tools/party-drink-calculator) |
| Check a finished drink's strength | [Cocktail ABV calculator](https://fixmeadrinkapp.com/free-tools/cocktail-abv-calculator) |
| Generate a garnish direction | [Cocktail garnish generator](https://fixmeadrinkapp.com/free-tools/cocktail-garnish-generator) |
| Browse curated drink collections | [Cocktail collections](https://fixmeadrinkapp.com/collections) |
| Explore the full recipe library | [Cocktail recipes](https://fixmeadrinkapp.com/recipes) |
| Learn syrup ratios | [Simple syrup guide](https://fixmeadrinkapp.com/blog/how-to-make-simple-syrup-11-and-rich-21-0d389f28-27cc-4272-a287-ee9d21f0d07f) |
| Compare orange-liqueur swaps | [Triple sec substitutes and ratios](https://fixmeadrinkapp.com/blog/triple-sec-substitute-best-swaps-and-exact-ratios-0c8a6b90-8066-4397-ad5e-c1ae104ddbc2) |
| Understand vermouth | [Vermouth guide](https://fixmeadrinkapp.com/blog/what-is-vermouth-a-simple-guide-to-the-aromatized-wine-400dc239-cacb-402a-9953-f5ae4ea515b7) |

## Evidence and testing

The research ledger scored demand, repeat use, Garçon fit, differentiation,
distribution value, maintainability, evaluation feasibility, portability,
discoverability, and implementation clarity.

Acceptance uses six cases per package. Claude Code and Codex each receive one
success prompt, one edge prompt, and one failure prompt. The
[testing record](./docs/testing.md) discloses completed matrices and the four
Claude replays still blocked by the prior account limit.

Run the repository checks locally.

```bash
npm test
```

## Contributing

Start with [CONTRIBUTING.md](./CONTRIBUTING.md). A new skill needs a distinct
job, current evidence, a non-overlapping invocation, progressive references,
checkable completion criteria, and the complete dual-host matrix.

Use [GitHub issues](https://github.com/garcon-drinks/garcon-ai-skills/issues)
for proposals and defects. Security reports belong in a private
[security advisory](https://github.com/garcon-drinks/garcon-ai-skills/security/advisories/new).

## License

The code and skill packages use the [MIT License](./LICENSE).

Garçon product artwork remains a Garçon brand asset. The banner can stay with
forks of this repository but cannot represent an unrelated product.
