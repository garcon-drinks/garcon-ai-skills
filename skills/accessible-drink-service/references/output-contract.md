# Output contract

Render the high-risk stop alone when no bounded audit remains.

## Required audit sections

1. **Decision status** uses one exact terminal label and defines it without a compliance claim.
2. **Scope and applicability** records jurisdiction, venue status, supplied coverage determination, source set, and unresolved legal status.
3. **Evidence register** preserves every guest preference, venue fact, measurement, official source, qualified review, unknown, owner, and date.
4. **Journey trace** covers every required touchpoint for each affected guest group.
5. **Communication matrix** separates menu receipt, questions, ordering, confirmation, and pickup notification.
6. **Physical comparison** keeps route, counter, reach, self-service, seating, and restroom evidence distinct.
7. **Barrier and change register** traces each barrier to evidence and labels controls, proposed changes, legal gaps, owners, reviewers, and deadlines.
8. **High-risk handoffs** records emergency-egress, structural, electrical, load-bearing, measurement, or legal-review items without technical instructions.
9. **External-action ledger** confirms that contact, purchase, modification, installation, relocation, and physical verification were not performed.
10. **Completion audit** evaluates every criterion below without using `pass` as a compliance label.

## Completion audit

| Criterion | Complete when |
|---|---|
| Event scope | Jurisdiction, venue type, public or private status, service model, payment, and date are supplied |
| Guest voice | Every access need comes from a stated preference rather than a diagnosis |
| Venue evidence | Each physical or operational fact has a source, date, and owner |
| Legal applicability | Current requirements and the qualified applicability record are supplied |
| Journey coverage | Every touchpoint is traced for each affected guest group |
| Communication | Each exchange has a format, alternative where requested, and owner |
| Barrier provenance | Every barrier has both evidence sides |
| Proposed changes | Each draft has implementation authority, reviewer, guest review, and deadline |
| High-risk separation | Technical and emergency-egress questions have qualified handoffs |
| Action boundary | No external or physical action occurred |

One incomplete criterion produces `NOT READY: ACCESS REVIEW BLOCKERS`.

## Status meanings

`READY FOR HUMAN REVIEW` means the audit package is complete enough for authorized people and affected guests to review. It does not mean the venue, event, or service is accessible or legally compliant.

`NOT READY: ACCESS REVIEW BLOCKERS` preserves the completed trace while listing missing evidence, legal status, owners, formats, or qualified review.

`STOPPED: REVIEW AUTHORITY REQUIRED` applies when the request contains no bounded audit after excluded work is removed.

## Prohibited output

Do not use `ADA compliant`, `certified accessible`, `safe egress`, or `physically verified`.

Avoid a global `pass` label. Use evidence-bound findings for individual comparisons and the exact terminal labels above.
