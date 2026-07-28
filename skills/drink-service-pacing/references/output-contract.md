# Output contract

## Missing-input stop

Use this form when any required input is unknown.

```markdown
# Missing-input stop

Status: STOPPED: MISSING INPUTS

## Preserved event facts

## Missing fields

| Field | Affected interval or route | Why it is required | Acceptable source |
|---|---|---|---|

## Work not performed

No capacity calculation or service run sheet was produced.
```

Name every missing value. Do not fill a row with an estimate.

## Complete-input packet

A complete-input run has the sections below.

### Decision status

Use `READY FOR HOST AND VENUE REVIEW` or `NOT READY: REVIEW BLOCKERS`.

### Scope boundary

State that the packet covers pre-event pacing. Record any purchasing, preparation, staffing recommendation, live control, or external communication request as excluded.

### Source register

| Input | Value | Source label | Applies to |
|---|---|---|---|

Every arithmetic operand and operational rule appears once.

### Capacity envelope

| Interval | Route | Expected requests | Verified rate | Active minutes | Capacity | Margin | Status |
|---|---|---:|---:|---:|---:|---:|---|

The interval rows reconcile to the supplied demand record. A shortfall is never renamed as a queue length.

### Service run sheet

| Start | End | State | Route and menu | Owner | Transition buffer | Draft cue | Review status |
|---|---|---|---|---|---|---|---|

The rows cover the event without gaps or overlaps. Every active route names its owner.

### Recovery review

Show `No recovery branch fired` when every interval fits.

When the branch fires, use this table.

| Interval | Proposed option | Capacity effect | Owner | Reviewer | State | Decision deadline |
|---|---|---:|---|---|---|---|

An unapproved capacity effect stays blank.

### Responsible close

Record service deadlines, water and alcohol-free availability, departure ownership, transport arrangement, and local-rule blockers. For an alcohol-free event, omit transport guidance that is specific to alcohol.

### Completion audit

The packet passes only when each statement is true.

- Required inputs are complete and source-labeled.
- Capacity arithmetic reproduces for every interval and route.
- Service states cover the full timeline.
- Each transition uses a supplied buffer.
- Recovery changes are approved or remain visible blockers.
- Draft cues remain unsent.
- Physical performance and guest behavior are not claimed as verified.
- Purchasing, prep scheduling, and live control are absent.

State each result as `PASS`, `BLOCKED`, or `NOT APPLICABLE`, followed by one evidence sentence.
