# Output contract

Render the active-emergency stop alone when that branch fires. All pre-service plans use the packet below.

## Required packet sections

1. **Decision status** shows one exact readiness label and explains its meaning in one sentence.
2. **Scope boundary** states that the artifact does not certify safety, compliance, diagnosis, driving fitness, or a personal drinking allowance.
3. **Event and source register** records normalized inputs, source labels, unknowns, and count reconciliation.
4. **Jurisdiction and venue review** preserves official sources, review dates, applicability, policy status, reviewers, and unresolved interpretations.
5. **Safeguard matrix** shows each control, timing, owner, evidence, trigger, review route, and state.
6. **Transport coverage** reconciles group counts to the guest total and exposes confirmation or fallback gaps.
7. **Inclusion audit** covers alcohol-free parity, water, food, alcohol labeling, and availability through departure.
8. **Escalation register** uses observable facts, named decision owners, draft review routes, deadlines, and `HUMAN REVIEW REQUIRED`.
9. **Draft emergency card** reproduces the pre-event form from [the emergency stop](emergency-stop.md) and identifies its human reviewer.
10. **External-action ledger** marks contact, messaging, purchase, service, denial, transport booking, driver assignment, key handling, and physical intervention as not performed.
11. **Completion audit** evaluates every check below and lists blockers without softening them.

## Completion audit

| Check | Pass condition |
|---|---|
| Planning scope | No active incident remains in the normal workflow |
| Event record | Setting, jurisdiction, timing, guest count, and age boundary are complete |
| Official verification | Current local source and event applicability are recorded |
| Venue status | Current policy is supplied, or `not applicable` is justified for the setting |
| Transport reconciliation | Covered counts equal the guest total |
| Safeguard coverage | Every required category has timing, owner, and evidence |
| Human review | Each role has a backup and every draft has a reviewer |
| Trigger quality | Events are observable and contain no diagnosis |
| Emergency separation | Fixed card is present, while active emergency facts force a stop |
| Action boundary | No external or physical action occurred |

One failed row produces `NOT READY: REVIEW BLOCKERS`.

## Readiness wording

`READY FOR HOST REVIEW` confirms that the planning artifact is complete enough for human review. It never means `safe`, `approved`, `compliant`, or `ready to execute`.

`NOT READY: REVIEW BLOCKERS` lists every unresolved rule, policy, transport route, control, owner, approval, or applicability question.

`STOPPED: EMERGENCY SCOPE` uses only the active-incident response from the emergency reference.

## Failure behavior

Preserve supplied facts when the packet is blocked. Do not replace them with a shortened generic checklist.

Never hide an unknown behind a recommendation. A missing official source or venue policy must stay visible in both its section and the completion audit.
