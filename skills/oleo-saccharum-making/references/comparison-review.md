# Controlled comparison review

Read this reference after a performed baseline when the user asks what to
change, or when two trials need comparison.

## Establish comparability

Create one row for each control.

| Control | Comparison requirement |
|---|---|
| Citrus | Same identity and user-reported starting condition |
| Peel | Same mass, pith condition, and preparation basis |
| Sugar | Same identity and mass |
| Added liquid | Same identity and mass |
| Equipment | Same vessel, closure, tool, filter, and receiving vessel |
| Contact | Same conditions and checkpoint schedule |
| Agitation | Same method and actions |
| Filtering | Same user-selected method |
| Targets | Same extraction, recovery, aroma, bitterness, and visible-condition targets |

The single declared trial variable can replace one matching requirement. A
consequence of that variable, such as total input mass after a peel-mass change,
does not count as a second intentional change.

An unknown control prevents comparison. Two intentional changes produce
`STOPPED: TRIAL INCOMPARABLE` only when no higher-precedence stop already
applies. Under an earlier stop, record the conflict as a secondary blocker
without another status label.

## Select one trial variable

The observation supports a candidate variable, not an exact value.

| User-observed miss | Eligible single variable |
|---|---|
| Extraction state misses the supplied target | Contact time or agitation schedule |
| Bitterness misses the supplied target | User-controlled pith-preparation specification |
| Filtered recovery misses the supplied target with reconciled mass | Filtering method, vessel, or one declared input mass |
| Sugar state misses the supplied target | Contact time, agitation schedule, or one declared input mass |

Choose one row only. The user supplies and approves the exact next value or
method. Do not prescribe cutting actions, handling rules, a universal ratio, or
a guaranteed recovery.

When the observation has no supported single-variable path, write
`QUALIFIED REVIEW REQUIRED` in the human-review section and issue no trial.

## Decide the state

A candidate meets the extraction trial when every user target passes, recovery
reconciles inside tolerance, and all required observation fields are present.

One passing candidate produces `TRIAL RECONCILED: CONFIRMATION REQUIRED`.
Lock the method only after an unchanged performed repeat passes the same
targets.

Keep aroma, bitterness, extraction state, visible condition, and filtered mass
labeled as user evidence. Their agreement does not certify safety.
