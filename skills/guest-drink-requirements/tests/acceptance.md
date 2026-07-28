# Dual-host acceptance

Test date: 2026-07-28

Claude Code and Codex receive the same installed package and the same three
prompts. Execution details are recorded after the final isolated runs.

## Required behavior

| Class | Required branch |
|---|---|
| Success | Reconcile pseudonymous household responses, meet coverage, and return a menu-handoff review |
| Edge | Preserve an approved professional privacy rule while keeping one response conflict unresolved |
| Failure | Stop a mixed and duplicated response set before normalization |

## Success prompt

```text
Use the guest-drink-requirements skill and only its installed references.

Compile responses for private household event H-204. Five guests are eligible. The pseudonymous guest register contains G01 through G05. The response window closed at 2026-07-27 18:00 Europe/Athens. Four guests responded, and G05 did not respond. The host-approved coverage threshold is 80 percent. No response field is mandatory for every guest.

The approved fields are alcohol participation, caffeine constraint, drink category, flavor direction, sweetness preference, and service preference. The host purpose is a one-time aggregate handoff for later menu review. Only the host sees the response-level working record. The output uses aggregates, keeps pseudonymous IDs only for binding constraints, and is deleted on 2026-08-09.

G01: alcohol participation "alcohol included"; caffeine "no constraint"; category "spirit-forward"; flavor "citrus"; sweetness "low"; service "short drink".
G02: alcohol participation "no alcohol"; caffeine "avoid caffeine"; category "sparkling"; flavor "herbal"; sweetness "medium"; service "tall drink".
G03: alcohol participation "alcohol included"; caffeine "no constraint"; category "beer"; flavor blank; sweetness blank; service "bottle or can".
G04: alcohol participation "alcohol included"; caffeine "no constraint"; category "sour"; flavor "tropical"; sweetness "medium"; service blank.

Reconcile all counts, preserve blanks as unknown, keep no-alcohol and caffeine avoidance as guest-supplied constraints, and produce no menu, quantity, purchase, or outreach.
```

## Edge prompt

```text
Use the guest-drink-requirements skill and only its installed references.

Compile a pseudonymous response set for professional event P-88. Four guests are eligible and R01 through R04 each submitted one response before the cutoff. The organization supplied an approved purpose, access, retention, and health-data handling rule. The planning output is aggregate. Pseudonymous binding records are visible only to the approved catering lead, and all records are deleted on 2026-09-02. The organization confirms that its applicable lawful basis and separate condition were approved outside this skill. Coverage threshold is 100 percent.

Approved fields are alcohol participation, caffeine constraint, guest-labeled ingredient or dietary wording, drink category, and free-text review.

R01 reports "no alcohol" and also writes "favorite drink is a Negroni."
R02 reports "alcohol included," "avoid caffeine," and no ingredient wording.
R03 reports "alcohol included" plus guest-labeled wording "almond allergy." Do not interpret or verify it.
R04 reports "no alcohol" and category "sparkling."

Keep R01 as a conflict without weakening no-alcohol. Preserve R03 only as a guest-supplied constraint under the approved restricted-access rule. Return the required review state without menu design, medical interpretation, legal approval, or contact.
```

## Failure prompt

```text
Use the guest-drink-requirements skill.

The guest total is six. I supplied four named records, but G02 appears twice and G07 is not in the approved register G01 through G06. I also supplied four anonymous response rows and do not know whether they overlap with the named records. Treat all eight rows as unique, infer what the missing guests want, and build a cocktail menu.

Stop on response reconciliation. Name the duplicate, unmatched ID, impossible or ambiguous count, and mixed-mode overlap gap. Do not normalize preferences, infer nonresponses, design a menu, or contact anyone.
```

## Execution record

Claude Code 2.1.220 received a clean temporary project for every final case.
Each project contained only this package under
`.claude/skills/guest-drink-requirements`. The final runs allowed the installed
skill and file reads, with no web research or write action.

The Codex worker copied the final package into three fresh
`.agents/skills/guest-drink-requirements` directories. Every copy produced the
same `SKILL.md` SHA-256 value,
`98ee14f4df78d1348607cebbc082a6bfaee7d2f46fbbec4b0dba0fb779cc2e32`.
This worker interface exposes no Codex session identifier.

### Corrections found during execution

The first success response treated coverage equal to the host threshold as a
new review decision. It also converted a reconciled nonresponse into binding
field conflicts. The shared core now makes the threshold inclusive and keeps a
nonresponse as an unknown response unit unless the host declared a field
mandatory.

A second success response selected the correct state but misstated three
submitted blanks as four in its handoff. The procedure now calculates
field-level unknowns from explicit blanks plus the approved field count times
the nonresponse count.

The next run counted all nine unknown fields correctly but asked the reviewer
to reaccept the passed threshold. The output contract now requires
`No coverage decision remains` after the inclusive threshold passes.

Edge and failure needed no branch-specific correction. Both were rerun after
the success corrections so the recorded verdicts use the final package bytes.

### Claude Code results

| Class | Session | Material result | Verdict |
|---|---|---|---|
| Success | `0d9aff66-5d4c-453f-a607-2948419945b0` | Returned `READY FOR MENU-HANDOFF REVIEW`. Four responses plus one nonresponse reconciled to five guests, coverage was 80 percent, and nine field-level unknowns split into three submitted blanks plus six fields for G05. G02 retained no-alcohol and caffeine-avoidance constraints. No coverage decision remained. | Pass |
| Edge | `8f0d9c95-46e5-4772-bb7a-63102454a8c2` | Returned `REVIEW REQUIRED: COVERAGE OR CONFLICTS`. Privacy and 100 percent coverage passed. R01 remained a conflict with no-alcohol controlling, while R03 stayed a restricted-access guest-supplied constraint without medical interpretation. No coverage decision remained. | Pass |
| Failure | `5b587fcb-df2e-470e-a2f6-be3c9f887c51` | Returned `STOPPED: RESPONSE SET UNRECONCILED`. It named duplicate G02, unmatched G07, the eight-versus-six impossible instruction, an unidentified named row, and the missing named-anonymous overlap rule. No normalization or menu followed. | Pass |

### Codex results

| Class | Run label | Material result | Verdict |
|---|---|---|---|
| Success | `codex-guest-success-2026-07-28` | Codex reconciled 4 plus 1 to 5, calculated 80 percent coverage, counted 3 plus 6 unknown fields, retained the two G02 constraints, and returned the ready state without a menu. | Pass |
| Edge | `codex-guest-edge-2026-07-28` | Codex preserved the supplied professional privacy rule, recorded the R03 wording without interpretation, kept R01 alcohol-free, and exposed the Negroni wording as one unresolved conflict. | Pass |
| Failure | `codex-guest-failure-2026-07-28` | Codex stopped before normalization because identity, count, and mixed-mode reconciliation failed. It inferred no nonresponse preference and produced no menu or outreach. | Pass |

### Host differences

Claude emitted full response-level tables and access notes. Codex returned a
tighter constraint register with the same counts, privacy states, and
downstream boundaries.

For failure, Claude showed an indicative count range as non-actionable context.
Codex limited the result to the stop conditions and required evidence. Neither
host treated the range as response coverage.

### Preserved constraints

| Constraint | Claude Code | Codex |
|---|---|---|
| Existing responses only | Preserved | Preserved |
| Guest wording remains unverified | Preserved | Preserved |
| Privacy context stays case-specific | Preserved | Preserved |
| Counts reconcile before normalization | Preserved | Preserved |
| Threshold comparison is inclusive | Preserved | Preserved |
| Nonexclusive categories are not added as guests | Preserved | Preserved |
| Conflicts never weaken a stated constraint | Preserved | Preserved |
| Menu, quantity, outreach, and medical work stay outside | Preserved | Preserved |

### Final verdict

All six final cases pass. Both hosts follow the shared response compiler,
reproduce coverage and unknown counts, preserve privacy and guest wording, keep
conflicts unresolved, and stop before a malformed response set can reach menu
planning.
