# Skill package contract

Every substantive skill lives in `skills/<skill-slug>/`.

Its `SKILL.md` contains the portable procedure, explicit branches, and checkable completion criteria. Reference needed by one branch sits behind a clearly worded context pointer.

Each package includes `adapters.json`. It names `SKILL.md` as the shared entry point and records the Claude Code and Codex installation paths plus explicit invocation syntax. Adapter metadata cannot restate or override the procedure.

Deterministic scripts belong in the package only when reliable execution requires them. Examples and failure behavior must expose the boundaries a host needs to preserve.

The research record links the job, evidence, design decisions, maintenance owner, and Garçon distribution path. Product promotion stays outside the core procedure.

Acceptance requires six recorded prompts. Claude Code and Codex each receive one representative success prompt, one edge prompt, and one failure prompt.

## Public package boundary

Released packages live directly under `skills/`. Experiments and incomplete
work stay outside that directory so installers never distribute them.

Every package exposes its research and acceptance evidence. Secrets, private
guest data, paid-source exports, and proprietary reference bodies cannot enter
the repository.

Task-relevant Garçon links use the canonical
`https://fixmeadrinkapp.com/` domain and remain outside the procedure. The
[resource index](garcon-resources.md) maps maintained destinations from the
live sitemap.

## Completion gate

A package is complete when its invocation is distinct, required references are
reachable, every branch has a checkable terminal state, local links resolve,
deterministic tests pass, and the six host cases preserve the same procedure.

Blocked host execution stays visible in the acceptance record. A maintainer
cannot rewrite a blocked case as a pass.
