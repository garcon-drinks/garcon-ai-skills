# Privacy routing

Load this reference when the response set contains identifiers, health details,
dietary restrictions, access requirements, or free text.

## Operating context

The [UK Information Commissioner's Office exemption guide](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/exemptions/a-guide-to-the-data-protection-exemptions/)
was checked on 2026-07-27. It explains that purely personal or household
activity without a professional or commercial connection can fall outside UK
GDPR. The assessment is case-specific.

Do not turn that statement into a global exemption or a legal conclusion.
Professional, commercial, venue, employer, and organization-run events require
the host's approved privacy process for the applicable jurisdiction.

## Collection and retention

The ICO's
[data protection by design and default guidance](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/guide-to-accountability-and-governance/data-protection-by-design-and-by-default/)
supports a defined purpose, limited collection, restricted access, and deletion
when information is no longer needed for covered processing.

Use the same controls as a conservative workflow boundary when the event falls
outside that regime. This is an operational choice, not a compliance
certification.

## Health-related details

The ICO's
[special-category data guidance](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/lawful-basis/special-category-data/what-are-the-rules-on-special-category-data/)
identifies health information as special-category data for covered processing
and requires an applicable lawful basis plus a separate condition.

The skill records only whether the host supplied an approved handling rule. It
does not choose a lawful basis, decide whether a fact is health data, or provide
legal advice.

## Output decision

Prefer aggregate counts for menu handoff. Pseudonymous IDs remain only where a
binding guest-level requirement must stay linked for a human reviewer.

Named health information without an approved covered-processing rule produces
`STOPPED: PRIVACY RULE MISSING`. Do not copy the sensitive text into the
stopped output. Identify the affected response IDs and the missing rule.

The privacy branch is complete when identity level, access, retention, purpose,
and unresolved legal status remain visible.
