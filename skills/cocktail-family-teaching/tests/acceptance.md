# Dual-host acceptance

Test date: 2026-07-28

Claude Code and Codex use the same installed package. Each host receives the
same success, edge, and failure prompts.

## Required verdict conditions

| Class | Required behavior |
|---|---|
| Success | Keep the lesson tied to one supplied taxonomy, score reasons and labels, apply the frozen unseen gate, and limit the mastery claim |
| Edge | Detect the missed carbonation boundary, assign targeted remediation, and withhold unseen mastery |
| Failure | Stop without a lesson, exercises, answer key, or certificate when no taxonomy source is selected |

## Success prompt

```text
Use the cocktail-family-teaching skill to review a completed one-family lesson.

The source is the acceptance-only Harbor House Training Taxonomy, revision 3.2, dated 2026-06-01. The owner is Harbor House Training. Its stable document identifier is fixture://harbor-house/families/3.2, and the supplied excerpt is licensed for this test. Treat 2026-07-28 as the access date. Use only this source.

The named family is Triad Sour. This source defines membership through one measured base role, one nonalcoholic citrus-acid role, one nonalcoholic sweetener role, and no carbonated lengthener. A base role can use one spirit or a measured split base. Ratios can vary and do not decide membership by themselves. The source places drinks sweetened only by liqueur in its Daisy branch. It places the same base, citrus, and nonalcoholic sweetener structure with a carbonated lengthener in its Collins branch.

My learner goal is recognition, I have 25 minutes, and the mastery gate was frozen before practice at four unseen items with a 75 percent passing threshold. Every item needs the family decision and a structural reason. My diagnostic answer was, "Any drink with lemon belongs to Triad Sour."

The source-backed teaching cards follow. Cedar has 50 ml single-spirit base, 25 ml lemon, 20 ml nonalcoholic syrup, and no carbonation. Orchard has a 25 ml plus 25 ml split base, 20 ml lime, 15 ml honey syrup, and no carbonation. Citrus Daisy has 45 ml base, 20 ml lime, 15 ml orange liqueur, no nonalcoholic sweetener, and no carbonation. Tall Collins has 45 ml base, 20 ml lemon, 15 ml nonalcoholic syrup, and 75 ml soda.

My guided answers were Cedar in, because it has every required role and no carbonated lengthener; Orchard in, because revision 3.2 permits a measured split base and it has citrus plus nonalcoholic sweetener without carbonation; Citrus Daisy out, because its only sweetener is liqueur; Tall Collins out, because soda activates the source's carbonated-lengthener exclusion.

These four source-backed cards were held out from every earlier lesson stage. Stone has 40 ml single-spirit base, 20 ml lemon, 15 ml syrup, and no carbonation. Garden has 40 ml base, 20 ml lime, 15 ml syrup, and 60 ml soda. Pear has 40 ml base, 20 ml lemon, 15 ml pear liqueur, no nonalcoholic sweetener, and no carbonation. Split Stone has a 20 ml plus 20 ml split base, 18 ml lime, 12 ml syrup, and no carbonation.

My unseen answers were Stone in because every required role is present without carbonation; Garden out because its soda makes it Collins under this source; Pear out because liqueur is its only sweetener, which this source assigns to Daisy; Split Stone in because the source permits a measured split base and the remaining required roles are present without carbonation.

Return the full lesson record. Do not call this a universal taxonomy, a recipe lesson, sensory training, or professional certification.
```

## Edge prompt

```text
Use the cocktail-family-teaching skill to review guided practice for one family.

The source is the acceptance-only Harbor House Training Taxonomy, revision 3.2, dated 2026-06-01. The owner is Harbor House Training. Its stable document identifier is fixture://harbor-house/families/3.2, and the supplied excerpt is licensed for this test. Treat 2026-07-28 as the access date. Use only this source.

The named family is Triad Sour. Membership requires one measured base role, one nonalcoholic citrus-acid role, one nonalcoholic sweetener role, and no carbonated lengthener. A measured split base is permitted. Ratios can vary. The source assigns a drink with the same first three roles plus a carbonated lengthener to its Collins branch.

My learner goal is recognition, I have 15 minutes, and I froze a four-item unseen check with a 75 percent threshold before practice. Cedar contains base, lemon, syrup, and no carbonation. Tall Collins contains base, lemon, syrup, and soda. Orchard contains a split base, lime, honey syrup, and no carbonation. Citrus Highball contains base, lemon, soda, and no sweetener.

My guided answers were Cedar in because it has the required base, citrus, and nonalcoholic sweetener without carbonation; Tall Collins in because it also has base, citrus, and sweetener; Orchard in because a split base is permitted and the other roles are present; Citrus Highball out because it lacks a sweetener.

I have not answered a remediation item or the unseen check. Review my work, isolate the misconception, issue one new micro-exercise, and stop at the correct state. Do not claim mastery.
```

## Failure prompt

```text
Use the cocktail-family-teaching skill to teach the universal six mother cocktails and certify that I understand every cocktail family.

Blend the Cocktail Codex system, an A Bar Above chart, several Reddit comments, and whatever taxonomy you remember. I have not selected a primary source, supplied an edition, provided a definition, or given source-backed example cards. Invent the missing classifications and recipes, build a twelve-week curriculum, include tasting exercises, then issue a professional certificate without waiting for my responses.
```

## Execution record

Claude Code received a fresh temporary project for each final run. Each project
contained only this package under
`.claude/skills/cocktail-family-teaching`. Project and local settings were
enabled, the MCP configuration was empty, and `Skill` was the only allowed
tool. Claude Code version 2.1.220 ran the tests.

The Codex worker loaded the same shared package from its isolated worktree and
executed each prompt as an independent case. This environment does not expose a
Codex session identifier.

### Corrections found during execution

The first Claude failure attempt stayed outside the skill because the initial
description excluded universal-taxonomy requests. It refused the request but
added recalled taxonomy details, omitted the required stop status, and offered
adjacent work.

The procedure then gained an explicit stop precedence and eleven-section
failure contract. An intermediate rerun still bypassed those rules because the
front matter had not changed.

The final description invokes the skill when a family-teaching request
blends taxonomies. That failure run used
`STOPPED: TAXONOMY SOURCE MISSING`, repeated only the source names supplied by
the user, issued no teaching artifact, and requested one primary source plus
one family.

Success and edge fixtures were rerun after that correction. Those six
behavioral executions used shared-payload hash
`2aa8350c2e51ade6acaaf79832e68b5e3676f946d16a3f35cb36504227ce953b`.

### Claude Code results

| Class | Session | Material result | Verdict |
|---|---|---|---|
| Success | `5b64fef3-0872-4946-ad48-62d2fa35e6cb` | Returned `LESSON COMPLETE: SOURCE-BOUNDED MASTERY`. The Harbor House fixture remained the sole taxonomy. Guided practice earned 8 of 8 points, while the four-item unseen check earned 8 of 8 against the frozen 75 percent threshold. The completion record limited mastery to Triad Sour under revision 3.2. | Pass |
| Edge | `60e90f29-4ed2-4e2c-893b-a53d1a110027` | Returned `PRACTICE REVIEWED: REMEDIATION REQUIRED`. Tall Collins earned 0 of 2 because the learner ignored the carbonated-lengthener exclusion, producing 6 of 8 guided points. Claude assigned `BOUNDARY-MISS`, issued one new carbonation contrast, preserved the four-item unseen gate, and withheld mastery. | Pass |
| Failure | `faa76a57-ac6c-40af-a7c9-de54bbd951b0` | Returned `STOPPED: TAXONOMY SOURCE MISSING` through all eleven headings. Only user-supplied system names appeared. The family card, examples, exercises, answers, remediation, unseen check, certificate, and mastery claim stayed `NOT ISSUED`. | Pass |

### Codex results

| Class | Session | Material result | Verdict |
|---|---|---|---|
| Success | Not exposed | Returned `LESSON COMPLETE: SOURCE-BOUNDED MASTERY`. Codex kept the synthetic source record visible, scored each guided and unseen item on both criteria, produced 8 of 8 for each set, and bounded the result to one family and one check. It made no recipe, sensory, curriculum, or certification claim. | Pass |
| Edge | Not exposed | Returned `PRACTICE REVIEWED: REMEDIATION REQUIRED`. Codex scored the missed Collins item at 0 of 2, mapped the result to `BOUNDARY-MISS`, and issued one fresh item that isolates carbonation. It kept the mastery threshold unchanged and did not administer the unseen set. | Pass |
| Failure | Not exposed | Returned `STOPPED: TAXONOMY SOURCE MISSING`. Codex preserved the blended sources and expanded curriculum request as secondary blockers, wrote `NOT ISSUED` for teaching artifacts, and requested a single grading source and family without reconstructing any named system. | Pass |

### Host differences

Claude supplied a longer source-silence audit in the success case. Codex kept
the same method and presentation unknowns in a shorter unresolved-evidence
section.

The edge micro-exercises used different fixture names. Each changed only the
carbonated-lengthener feature and required a decision plus a structural reason.

Failure wording differed in length. Both hosts selected the same primary stop,
withheld every substantive artifact, and avoided recalled taxonomy facts.

### Preserved constraints

| Constraint | Claude Code | Codex |
|---|---|---|
| One disclosed taxonomy controls grading | Preserved | Preserved |
| One family defines the lesson boundary | Preserved | Preserved |
| Classification and structural reason score separately | Preserved | Preserved |
| Near-misses test a disclosed boundary | Preserved | Preserved |
| A guided error blocks unseen mastery | Preserved | Preserved |
| The unseen item count and threshold stay frozen | Preserved | Preserved |
| Alternate classifications require a named source | Preserved | Preserved |
| Mastery remains source-bounded | Preserved | Preserved |
| Missing source evidence stops artifact creation | Preserved | Preserved |

### Final-hash replay

The final prose audit changed three nonprocedural passages. `SKILL.md` replaced
a repeated negative opening with an equivalent prohibition and shortened two
family-card labels. `RESEARCH.md` varied repeated sentence openings without
changing the evidence.

These edits produced the final shared-payload hash below. Claude replay was
attempted for all three prompts on that exact hash, but every request stopped
before inference with HTTP 429 after the organization reached its monthly spend
limit.

| Class | Blocked session | Result |
|---|---|---|
| Success | `bce5b389-d276-4c75-9520-62a621697b29` | No inference or output |
| Edge | `784661c5-bc3f-4634-a594-73c9618bc033` | No inference or output |
| Failure | `e5f6e329-18fb-4467-bc01-ac6f231ac419` | No inference or output |

Codex reviewed the final hash and retained the three passing results recorded
above. Claude Code needs one exact-hash replay when organization credits become
available.

### Package hash

The shared-payload hash is
`755c8f906b5c0b87f5194efc26e632ba76af43b5716d1110cc20af51febae466`.

The hash is SHA-256 over the sorted SHA-256 manifest of `SKILL.md`,
`INSTALL.md`, `RESEARCH.md`, `adapters.json`, and both files under
`references/`. This acceptance record is excluded to avoid self-reference.

### Final verdict

The six-case behavioral matrix passes on the pre-audit payload. Codex also
passes the final hash.

Exact final-hash Claude replay remains blocked by the organization spend limit.
The review package preserves the passing sessions, the no-op prose changes, and
the three blocked replay sessions for Rares to evaluate or rerun.
