# Output contract

## Unresolved-task stop

Use this structure when a required duration, prerequisite, safety value, storage state, or capacity is unknown.

```markdown
# Unresolved-task stop

Status: STOPPED: UNRESOLVED TASKS

## Preserved event facts

## Unresolved tasks

| Task | Missing or conflicting input | Source needed | Blocked descendants |
|---|---|---|---|

## Independent lanes

## Work not performed

Start and finish remain unassigned for every unresolved task. The packet contains no complete prep schedule.
```

Name every affected task and descendant. Do not fill a gap with an estimate.

## Complete-input packet

Render each section below when all required task inputs are present.

### Decision status

Use `READY FOR HOST REVIEW` or `NOT READY: REVIEW DECISIONS`.

### Scope boundary

State that the packet covers pre-event drink preparation. Record quantity estimation, menu selection, live service, and external communication as excluded.

### Source register

| Input | Value | Source label | Applies to |
|---|---|---|---|

Every duration, deadline, capacity, safety rule, storage state, quality preference, owner, and prerequisite appears once.

### Task graph

| Task | Produces | Duration | Prerequisites | Owner | Execution resources | Completion check |
|---|---|---:|---|---|---|---|

The graph must be acyclic and account for every supplied menu component.

### Backward schedule

| Start | Finish | Task | Owner | Dependency boundary | Capacity assignment | Status |
|---|---|---|---|---|---|---|

Rows use one timezone, preserve full durations, and finish by the fixed deadline.

### Holding audit

| Component | Hold begins | Consumed | Planned state | Capacity units | Safety result | Quality result |
|---|---|---|---|---:|---|---|

Safety and quality results stay in separate columns. Planned storage is never described as physically verified.

### Critical path and slack

| Task | Dependency-ready time | Placed start | Slack | Critical |
|---|---|---|---:|---|

Every zero-slack task is visible.

### Review decisions

Show `No review decision remains` when every safety and quality check passes.

Use the table below for an open quality or recovery decision.

| Decision | Classification | Owner | Reviewer | Deadline | Schedule effect | State |
|---|---|---|---|---|---|---|

Quality rows use `QUALITY ONLY`. Unapproved changes do not alter schedule arithmetic.

### Delay response

For each critical task, name the first blocked descendant and the review path. Reassignment, capacity additions, method changes, and menu edits remain proposals.

### Completion audit

State each result as `PASS`, `BLOCKED`, or `NOT APPLICABLE`, followed by one evidence sentence.

- Every required task input is source-labeled.
- Dependency arithmetic reproduces.
- Owner and resource capacity fits every overlap.
- Applicable safety limits and storage states hold.
- Quality preferences remain separate from safety.
- Terminal tasks finish by their deadlines.
- Review decisions are visible and unchanged by assumption.
- No physical condition or external action is claimed.

The packet passes only when every applicable statement is `PASS`.
