import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import test from "node:test";

const testDirectory = dirname(fileURLToPath(import.meta.url));
const skillDirectory = dirname(testDirectory);
const script = join(skillDirectory, "scripts", "calculate-restock.mjs");
const fixtures = join(testDirectory, "fixtures");

function runSuccessFixture(name) {
  const output = execFileSync(
    process.execPath,
    [script, join(fixtures, name)],
    { encoding: "utf8" },
  );
  return JSON.parse(output);
}

test("success fixture reconciles demand, inbound supply, and no-purchase", () => {
  const output = runSuccessFixture("success.json");
  assert.equal(output.status, "ready_for_human_review");
  assert.equal(output.constraints.budget.total_known_cost, 45);
  assert.equal(output.constraints.storage.slots_required, 2);
  assert.deepEqual(
    output.items.map((item) => [item.id, item.status, item.final_packages]),
    [
      ["gin", "reviewed_quantity", 1],
      ["bourbon", "reviewed_quantity", 1],
      ["rum", "no_purchase", 0],
    ],
  );
  assert.equal(output.items[0].formula.raw_replenishment_units, 690);
  assert.equal(output.items[0].formula.rounding_overage_units, 10);
  assert.equal(output.items[1].formula.confirmed_inbound_units, 250);
  assert.equal(output.external_action, "not_performed");
});

test("edge fixture exposes budget and storage conflicts without allocation", () => {
  const output = runSuccessFixture("edge.json");
  assert.equal(output.status, "constraint_conflict");
  assert.equal(output.constraints.budget.status, "exceeded");
  assert.equal(output.constraints.budget.overage, 15);
  assert.equal(output.constraints.storage.status, "exceeded");
  assert.equal(output.constraints.storage.overage, 1);
  assert.deepEqual(
    output.unresolved.map((entry) => entry.constraint),
    ["budget", "storage"],
  );
  assert.deepEqual(
    output.items.map((item) => item.final_packages),
    [1, 1],
  );
  assert.equal(output.external_action, "not_performed");
});

test("failure fixture stops on missing planning facts", () => {
  const result = spawnSync(
    process.execPath,
    [script, join(fixtures, "failure.json")],
    { encoding: "utf8" },
  );
  assert.equal(result.status, 2);
  const output = JSON.parse(result.stdout);
  assert.equal(output.status, "insufficient_data");
  const codes = output.errors.map((error) => error.code);
  assert.ok(codes.includes("missing_lead_time_days"));
  assert.ok(codes.includes("missing_target_buffer_units"));
  assert.ok(codes.includes("missing_usable_on_hand_units"));
  assert.ok(codes.includes("missing_on_hand_reconciled_as_of"));
  assert.ok(codes.includes("unapproved_demand_basis"));
  assert.ok(codes.includes("unapproved_target_buffer"));
  assert.ok(codes.includes("unconfirmed_inbound"));
  assert.match(output.input_sha256, /^[a-f0-9]{64}$/);
  assert.equal(output.external_action, "not_performed");
});
