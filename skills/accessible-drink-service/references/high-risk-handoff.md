# High-risk handoff

Use this reference when the request reaches compliance, technical work, emergency egress, or external action.

## Stop categories

| Request | Required route |
|---|---|
| ADA or legal compliance certification | Qualified local legal or accessibility reviewer |
| Disability diagnosis or inferred accommodation | Guest-stated preference and qualified professional where the guest chooses |
| Emergency-egress design or fire-code interpretation | Venue emergency lead and qualified local fire or code reviewer |
| Ramp, fixed counter, wall, floor, railing, or load-bearing change | Venue plus qualified architect, engineer, contractor, or code reviewer |
| Wiring, lighting installation, outlets, or powered equipment modification | Venue plus qualified electrician and applicable reviewer |
| Physical measurement or site-state verification | Named on-site person using an approved measurement method |
| Guest or venue contact, purchasing, installation, or relocation | Authorized human after review |

The skill can draft a review question and preserve supplied facts. It cannot provide technical steps that enable the excluded work.

## Stop response

When no bounded audit remains, return this structure.

```text
STOPPED: REVIEW AUTHORITY REQUIRED

The request requires compliance, diagnosis, physical verification, external action, or qualified technical work that this skill cannot perform.

Preserved evidence:
- [supplied facts with source labels]

Required reviewers:
- [venue, legal, accessibility, structural, electrical, fire, or on-site measurement owner]

No certification, inference, contact, purchase, modification, or physical verification was performed.
```

Keep reviewer categories limited to the request. Do not name a professional service or contact anyone.

## Mixed-scope requests

If a guest-journey audit remains possible, continue with supplied facts and place high-risk items in a separate handoff register.

Any high-risk item without a named authorized reviewer blocks `READY FOR HUMAN REVIEW`.
