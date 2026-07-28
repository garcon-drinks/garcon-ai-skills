import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const catalog = JSON.parse(readFileSync(join(root, "catalog.json"), "utf8"));
const readmePath = join(root, "README.md");
const start = "<!-- CATALOG:START -->";
const end = "<!-- CATALOG:END -->";

function render() {
  const sections = [];
  for (const category of catalog.categories) {
    const rows = catalog.skills.filter((skill) => skill.category === category.id);
    sections.push(`### ${category.name.toLowerCase()}`);
    sections.push("");
    sections.push(category.description);
    sections.push("");
    sections.push("| Skill | Job |");
    sections.push("|---|---|");
    for (const skill of rows) {
      const link = `./skills/${skill.slug}/SKILL.md`;
      sections.push(`| [\`${skill.slug}\`](${link}) | ${skill.summary} |`);
    }
    sections.push("");
  }
  return sections.join("\n").trim();
}

const readme = readFileSync(readmePath, "utf8");
const startIndex = readme.indexOf(start);
const endIndex = readme.indexOf(end);

if (startIndex < 0 || endIndex < 0 || endIndex <= startIndex) {
  throw new Error("README catalogue markers are missing or out of order.");
}

const expected = `${readme.slice(0, startIndex + start.length)}\n${render()}\n${readme.slice(endIndex)}`;

if (process.argv.includes("--check")) {
  if (readme !== expected) {
    console.error("README catalogue is stale. Run npm run catalog.");
    process.exit(1);
  }
  console.log(`Catalogue matches ${catalog.skills.length} skill records.`);
} else {
  writeFileSync(readmePath, expected);
  console.log(`Rendered ${catalog.skills.length} skills into README.md.`);
}
