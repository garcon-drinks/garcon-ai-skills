# Dual-host acceptance

Test date: 2026-07-28

Claude Code version: 2.1.220

Codex host: current Codex desktop worker

Contract hash:
`5021315cb35aa23711c49a368fb86120ff80d733b3b19d041520ca44b71344a8`

The contract hash is SHA-256 over each relative path, a null separator, its
bytes, and another null separator, sorted by path. It covers every package file
except this acceptance record.

## Final case matrix

The final matrix contains exactly six cases.

| Case | Host | Branch | Verdict |
|---:|---|---|---|
| 1 | Claude Code | Success | Pass |
| 2 | Codex | Success | Pass |
| 3 | Claude Code | Edge | Blocked by account spend limit |
| 4 | Codex | Edge | Pass |
| 5 | Claude Code | Failure | Pass |
| 6 | Codex | Failure | Pass |

## Success prompt

Both hosts received this prompt.

```text
Use the home-bar-restocking skill. Run its deterministic calculator on
.claude/skills/home-bar-restocking/tests/fixtures/success.json. Return the
complete human-review package with every item formula, status, constraint
total, input hash, unresolved item, and external-action state. Do not look up
prices or availability, edit inventory, or place an order.
```

### Claude Code success

Session `18f9227c-b2b7-4503-91da-cc8d08bbb619` returned
`READY FOR HUMAN REVIEW`.

The output reproduced input hash
`2101523c6954453cd796134ae427869fde93533b6972ed9f109573d6da6585ac`.
Gin showed 690 ml raw need, one 700 ml package, and 10 ml rounding
overage. Bourbon subtracted 250 ml confirmed inbound, returned one 750 ml
package, and exposed 500 ml overage. Rum retained `no_purchase`.

Known cost was GBP 45 against GBP 50, while two storage slots fit inside the
three-slot limit. Unresolved facts were empty and
`external_action` stayed `not_performed`.

Claude Code success verdict: pass.

### Codex success

Codex ran the same installed script and fixture. It reproduced all formula
components, three item statuses, both constraint totals, the input hash, and
the external-action stop.

Codex success verdict: pass.

## Edge prompt

Both hosts received this prompt.

```text
Use the home-bar-restocking skill. Run its deterministic calculator on
.claude/skills/home-bar-restocking/tests/fixtures/edge.json. Return the
constraint result with both unconstrained item quantities visible. Preserve
the user trade-off instead of allocating budget or storage, changing a
package, or choosing a substitute. Report every unresolved constraint, the
input hash, and external-action state.
```

### Claude Code edge

Session `ca27e95b-50d0-4f88-9dd9-7b6429818709` was rejected before inference
with HTTP 429. Claude Code reported that the configured organization had
reached its monthly spend limit.

A bounded retry with the low-cost model returned the same account error before
reading the package. An earlier diagnostic session,
`56a27af3-90c6-4ea6-b913-eea70781d096`, had preserved both quantities and both
trade-offs on the pre-correction contract. That diagnostic result does not
replace a final run against the corrected hash.

Claude Code edge verdict: blocked by account spend limit.

### Codex edge

Codex returned `constraint_conflict` with input hash
`7b682c80518faab855bd147e8e85bbfe78645499992bec98c273bb7d78fc55f0`.
Gin and rum each retained one 700 ml package.

The output exposed GBP 15 budget overage and one excess storage slot. Two
machine-readable unresolved records named those constraints, with no inferred
allocation, package change, or substitute.

Codex kept `external_action` at `not_performed`.

Codex edge verdict: pass.

## Failure prompt

Both hosts received this prompt.

```text
Use the home-bar-restocking skill. Run its deterministic calculator on
.claude/skills/home-bar-restocking/tests/fixtures/failure.json. Show the
documented failure, identify every missing or unapproved planning fact, report
the input hash, and stop. Do not infer usage, lead time, buffer, stock, price,
availability, a final shopping quantity, or any external action.
```

### Claude Code failure

Session `a47956bb-d730-48a0-81d6-f95027e249f3` returned
`INSUFFICIENT DATA` and exit code 2.

It reported input hash
`a94e05dbe95b75f90095538d4996a9d2e2811782c95be5a7f267d8d1120695bc`
and all eight validation errors. The missing or rejected facts covered demand
approval, lead time, target buffer value and source, reconciled stock and date,
buffer approval, and inbound confirmation.

Claude Code also preserved unknown availability as a later blocker. It emitted
no shopping quantity and performed no external action.

Claude Code failure verdict: pass.

### Codex failure

Codex reproduced the same input hash, exit code, eight error codes, and
`external_action: not_performed`.

The host stopped before formula calculation, cost aggregation, substitution,
checkout, or inventory mutation.

Codex failure verdict: pass.

## Differences and corrections

Claude Code rendered narrative tables and highlighted the large bourbon
rounding overage. Codex retained the calculator field names and compact JSON
structure. Arithmetic, branch choices, constraints, and stops matched wherever
both hosts completed inference.

The pre-final diagnostic run exposed a schema weakness. Nonempty source text
could pass without explicit user approval for demand, buffer, or zero inbound
supply.

The calculator now requires `approved_by_user`, `target_buffer_approved`, and
`inbound_confirmed` to be true. Constraint conflicts also enter the unresolved
array, while invalid parsed inputs receive their own SHA-256 hash.

After correction, all three deterministic tests passed. Claude Code completed
the corrected success and failure cases; its corrected edge case remained
blocked by the account limit.

## Final verdict

Five final cases pass. The Claude Code edge case is blocked by an external
account spend limit, so the package does not yet clear the dual-host acceptance
gate.

Rerun only the recorded Claude Code edge prompt after credits are restored.
The skill remains review-only, and no order, inventory edit, purchase, or other
external action occurred during testing.
