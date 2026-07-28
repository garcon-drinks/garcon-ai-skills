import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const failures = [];

function fail(message) {
  failures.push(message);
}

function readJson(path) {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    fail(`${relative(root, path)} is invalid JSON: ${error.message}`);
    return null;
  }
}

function walk(directory) {
  const files = [];
  for (const name of readdirSync(directory)) {
    const path = join(directory, name);
    if (statSync(path).isDirectory()) {
      if (name !== ".git" && name !== "node_modules") {
        files.push(...walk(path));
      }
    } else {
      files.push(path);
    }
  }
  return files;
}

const catalog = readJson(join(root, "catalog.json"));
const packageJson = readJson(join(root, "package.json"));
const plugin = readJson(join(root, ".claude-plugin", "plugin.json"));
const marketplace = readJson(join(root, ".claude-plugin", "marketplace.json"));

if (!catalog || !packageJson || !plugin || !marketplace) {
  process.exit(1);
}

if (catalog.skills.length !== 25) {
  fail(`catalog.json contains ${catalog.skills.length} skills instead of 25.`);
}

const categoryIds = new Set(catalog.categories.map((category) => category.id));
const catalogSlugs = catalog.skills.map((skill) => skill.slug);
const uniqueSlugs = new Set(catalogSlugs);

if (uniqueSlugs.size !== catalogSlugs.length) {
  fail("catalog.json contains duplicate skill slugs.");
}

const skillRoot = join(root, "skills");
const directorySlugs = readdirSync(skillRoot)
  .filter((name) => statSync(join(skillRoot, name)).isDirectory())
  .sort();
const expectedSlugs = [...catalogSlugs].sort();

if (JSON.stringify(directorySlugs) !== JSON.stringify(expectedSlugs)) {
  fail("The released skills directory does not match catalog.json.");
}

const requiredFiles = [
  "SKILL.md",
  "INSTALL.md",
  "RESEARCH.md",
  "adapters.json",
  "tests/acceptance.md",
];

for (const skill of catalog.skills) {
  const directory = join(skillRoot, skill.slug);
  if (!categoryIds.has(skill.category)) {
    fail(`${skill.slug} uses an unknown category.`);
  }
  if (!Number.isInteger(skill.score) || skill.score < 35 || skill.score > 50) {
    fail(`${skill.slug} has an invalid gate score.`);
  }
  for (const file of requiredFiles) {
    if (!existsSync(join(directory, file))) {
      fail(`${skill.slug} is missing ${file}.`);
    }
  }

  const references = join(directory, "references");
  if (!existsSync(references)
      || !readdirSync(references).some((name) => name.endsWith(".md"))) {
    fail(`${skill.slug} has no disclosed Markdown reference.`);
  }

  const skillText = readFileSync(join(directory, "SKILL.md"), "utf8");
  const frontmatterMatch = skillText.match(/^---\n([\s\S]*?)\n---/);
  const frontmatter = frontmatterMatch ? frontmatterMatch[1] : "";
  const nameMatch = frontmatter.match(/^name:\s*([^\n]+)$/m);
  const descriptionMatch = frontmatter.match(/^description:\s*([^\n]+)$/m);
  if (!nameMatch || nameMatch[1].trim() !== skill.slug) {
    fail(`${skill.slug} frontmatter name does not match its directory.`);
  }
  if (!descriptionMatch || descriptionMatch[1].trim().length < 40) {
    fail(`${skill.slug} needs a useful frontmatter description.`);
  }

  const adapters = readJson(join(directory, "adapters.json"));
  if (adapters) {
    if (adapters.shared_core !== "SKILL.md") {
      fail(`${skill.slug} adapters must name SKILL.md as shared_core.`);
    }
    if (!adapters.claude_code || !adapters.codex) {
      fail(`${skill.slug} adapters must describe Claude Code and Codex.`);
    }
  }

  const acceptance = readFileSync(join(directory, "tests", "acceptance.md"), "utf8");
  for (const term of ["Claude", "Codex", "success", "edge", "failure", "verdict"]) {
    if (!acceptance.toLowerCase().includes(term.toLowerCase())) {
      fail(`${skill.slug} acceptance record does not mention ${term}.`);
    }
  }
}

if (packageJson.version !== plugin.version
    || packageJson.version !== marketplace.metadata.version) {
  fail("Package and Claude plugin versions must match.");
}

const markdownFiles = walk(root).filter((path) => path.endsWith(".md"));
const linkPattern = /!?\[[^\]]*\]\(([^)]+)\)/g;
const prosePatterns = [
  ["em dash", /\u2014/],
  [
    "banned hedge",
    new RegExp(
      `\\b(?:${[
        "mi" + "ght",
        "of" + "ten",
        "us" + "ually",
        "could " + "potentially",
        "in many " + "cases",
      ].join("|")})\\b`,
      "i",
    ),
  ],
  ["banned filler", /let.s dive in|here.s the thing|at the end of the day|in today.s fast-paced|more on that later|but wait, there.s more/i],
];

for (const path of markdownFiles) {
  const text = readFileSync(path, "utf8");
  if (/https:\/\/fixmeadrink\.com(?:\/|[)\s]|$)/.test(text)) {
    fail(`${relative(root, path)} uses the noncanonical product domain.`);
  }
  for (const [label, pattern] of prosePatterns) {
    if (pattern.test(text)) {
      fail(`${relative(root, path)} contains ${label}.`);
    }
  }

  for (const match of text.matchAll(linkPattern)) {
    const target = match[1].trim().replace(/^<|>$/g, "");
    if (/^(?:https?:|mailto:|#)/.test(target)) {
      continue;
    }
    const local = target.split("#", 1)[0];
    if (local && !existsSync(resolve(dirname(path), local))) {
      fail(`${relative(root, path)} has a broken local link to ${target}.`);
    }
  }
}

const catalogueCheck = spawnSync(
  process.execPath,
  [join(root, "scripts", "render-catalog.mjs"), "--check"],
  { encoding: "utf8" },
);
if (catalogueCheck.status !== 0) {
  fail(catalogueCheck.stderr.trim() || "README catalogue check failed.");
}

if (failures.length) {
  console.error(`Repository validation failed with ${failures.length} issue(s).`);
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log(`Validated ${catalog.skills.length} skills and ${markdownFiles.length} Markdown files.`);
