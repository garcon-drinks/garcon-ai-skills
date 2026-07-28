# Backward-pass method

Load this reference after the task graph is complete.

## Normalize time

Use one timezone and minute resolution. Record the fixed service time as the final milestone.

Each task has a duration, deadline, prerequisites, owner, execution resources, holding resources, and completion check. A terminal task without an earlier supplied deadline finishes at service time.

Reject a dependency cycle. Preserve the cycle members as unresolved rather than deleting an edge.

## Place tasks

Work from terminal tasks toward their prerequisites.

1. Set each terminal task's latest finish to its supplied deadline or the fixed service time.
2. Subtract its full duration to obtain the latest start.
3. Set a prerequisite's latest finish to the earliest latest-start value among its dependent tasks.
4. Subtract the prerequisite duration.
5. Move a task earlier when its owner or execution resource is already occupied.
6. Repeat the dependency checks after every capacity move.

When independent tasks share a deadline and no user priority exists, sort task IDs ascending and place them in that order from the latest available slot. The first ID keeps the latest slot; each later ID moves earlier as capacity requires. This makes placement reproducible without inventing importance.

## Reconcile capacity

One owner handles one task at a time unless a supplied parallel-work limit states otherwise.

Execution capacity applies from task start through task finish. Holding capacity begins when a component is complete and ends when the consuming task starts or service begins.

Apply both capacity inequalities to each minute or declared scheduling block.

`assigned execution units <= confirmed execution capacity`

`holding units assigned <= confirmed refrigeration or transport capacity`

Move the lowest-priority conflicting task earlier, then recheck its safety and quality hold windows. Unknown capacity stops every task that requires the missing units.

## Calculate slack

After placement, calculate the earliest finish allowed by prerequisites and the latest start allowed by dependents.

`dependency slack = latest scheduled start - earliest dependency-ready time`

Zero slack identifies a critical-path task. Negative slack means the graph does not fit and remains unresolved.

Capacity moves can consume slack without changing dependencies. Show the original latest start, placed start, and remaining slack so the effect stays visible.

## Check the result

Every dependency must finish at or before the dependent task starts.

Owner and resource assignments must stay within declared capacity across every overlap.

All terminal tasks must finish by their deadlines. A schedule that misses a deadline remains unresolved even when all tasks have timestamps.

The backward pass is complete when every scheduled timestamp reproduces from the recorded duration, dependency boundary, and capacity move.
