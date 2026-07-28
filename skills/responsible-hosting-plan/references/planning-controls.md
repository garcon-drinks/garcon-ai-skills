# Planning controls

Use this reference after the request passes emergency triage.

## Minimum control matrix

| Category | Required evidence | Completion check |
|---|---|---|
| Event boundary | Guest count, age boundary, service phases, departure window, setting, and jurisdiction | Counts and times reconcile |
| Rule record | Current official local source plus venue or provider policy status | Applicability and human reviewer are present |
| Alcohol-free parity | Named choices, menu visibility, presentation, access timing, and stock owner | Coverage spans every service phase |
| Water and food | Access windows, location, owner, and replenishment review point | Water continues through departure |
| Alcohol disclosure | Alcohol in drinks and food is identified in the supplied menu or signage plan | Unlabeled items remain blocked |
| Transport | One route per guest, advance confirmation, fallback status, owner, and reviewer | Route counts equal guest count |
| Decision roles | Plan owner, transport reviewer, service-decision reviewer, emergency-card reviewer, and backups | Every role is filled |
| Escalation | Observable event, decision owner, draft route, deadline, and approval state | Diagnosis and autonomous action are absent |

Alcohol-free parity means guests can find and obtain a considered option without being singled out. It does not require the same ingredients or recipe format.

## Control states

`CONFIRMED` records a supplied control whose owner, timing, and evidence are complete.

`DRAFT FOR REVIEW` identifies a proposed safeguard awaiting a named human decision.

`BLOCKED` marks missing evidence, ownership, coverage, or applicability.

The model cannot turn a draft into a confirmed control. User-supplied approval must identify the reviewer and decision state.

## Observable trigger test

A valid trigger describes something a person can report without a medical or legal conclusion.

Accepted examples include a planned ride becoming unavailable, the water station becoming inaccessible, an alcohol-free option running out, a reviewer leaving the event, or a guest stating an intention to drive after drinking.

Reject labels such as `too drunk`, `unsafe guest`, `overdose confirmed`, or `legally impaired`. Convert none of them into model judgments.

An emergency fact from [the emergency stop](emergency-stop.md) exits this matrix immediately.

## Review route contract

Every non-emergency trigger carries a proposed human review route with these fields.

| Field | Required value |
|---|---|
| Observed fact | Neutral event description |
| Recorder | Assigned human role |
| Decision owner | Named host or venue role |
| Draft options | Reviewable choices without a command |
| Prohibited action | Contact, booking, purchase, service, denial, key handling, or physical intervention |
| State | `HUMAN REVIEW REQUIRED` until a person records a decision |

Do not predict how the owner will decide. The output can expose missing options and constraints without selecting a live response.

## Official planning basis

- [NIAAA inclusive hosting guidance](https://www.niaaa.nih.gov/about-niaaa/directors-page/niaaa-directors-blog/holiday-party-here-are-tips-hosting-party-including-guests-who-may-not-be-drinking), dated 2022-12-12 and reviewed 2026-07-28.
- [CDC impaired-driving prevention](https://www.cdc.gov/impaired-driving/what-you-can-do/index.html), dated 2026-01-28 and reviewed 2026-07-28.

NIAAA supports varied alcohol-free drinks, food emphasis, alcohol disclosure, activities that do not center alcohol, and non-stigmatizing treatment of guests who decline alcohol.

CDC supports advance transport planning, trusted designated drivers who do not drink alcohol or use drugs, alcohol-free beverages, and rides with a driver who has not been drinking or using drugs. The source does not establish fitness to drive for a named person.
