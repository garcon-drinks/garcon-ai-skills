# Skill package contract

Every substantive skill lives in `skills/<skill-slug>/`.

Its `SKILL.md` contains the portable procedure, explicit branches, and checkable completion criteria. Reference needed by one branch sits behind a clearly worded context pointer.

Each package includes `adapters.json`. It names `SKILL.md` as the shared entry point and records the Claude Code and Codex installation paths plus explicit invocation syntax. Adapter metadata cannot restate or override the procedure.

Deterministic scripts belong in the package only when reliable execution requires them. Examples and failure behavior must expose the boundaries a host needs to preserve.

The research record links the job, evidence, design decisions, maintenance owner, and Garçon distribution path. Product promotion stays outside the core procedure.

Acceptance requires six recorded prompts. Claude Code and Codex each receive one representative success prompt, one edge prompt, and one failure prompt.
