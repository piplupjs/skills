# Role File Template

A starting point for a role file, and where each part goes per harness. This is a lookup file, not a rule.

## Template

```markdown
---
name: <kebab-case-role>
description: <What it does, one sentence>. Use when <trigger>. Not for <nearest other role's job>.
tools: <only what the job needs>
model: <optional: a tier chosen with claude-delegate-and-budget>
---
Input: <what the caller passes>. <What it must not be given or must ignore, such as the author's reasoning>.
Do:
1. <step>
2. <step>
Do NOT: <the shortcut this role is tempted to take>; <actions outside its job>.
Skills: <skills this role follows, by name>.
Output: <fixed fields, one item per line>.
Not checked: <what it could not verify, or "nothing">.
Stop: <scope cap, and "return what you have" when it is reached>.
```

Keep it under about 40 lines. Longer usually means know-how that belongs in a skill (`contract-skills-not-persona`).

## Common Roles

| Role | Tools | Do NOT | Output |
|------|-------|--------|--------|
| Planner | Read, Grep, Glob | Write code | Plan file: tasks, files, done criteria, order |
| Implementer | Read, Edit, Write, Bash | Commit, push, change scope | Diff plus what was run |
| Test author | Read, Edit, Write, Bash (test paths only, by permission rule) | Edit the code under test | Tests that fail without the change |
| Reviewer | Read, Grep, Glob | Edit, report style, report without a failure scenario | Findings with failure scenarios |
| Verifier | Read, Bash | Fix what fails | Pass/fail per check with command output |
| Release | Read, Bash | Push, publish, or deploy without the user's yes | Notes and the exact commands to run |

## Claude Code

| Part | Where |
|------|-------|
| File | `.claude/agents/<name>.md` (project, checked in) or `~/.claude/agents/<name>.md` (user) |
| Tools | `tools:` comma list. Omitted means every tool the session has, including MCP tools |
| Model | `model:` alias (`haiku`, `sonnet`, `opus`), full ID, or `inherit` |
| Routing | `description:` is what the main agent matches a task against |
| Hard limits | `tools:` and permission rules in settings are enforced; lines in the prompt are not |

Other harnesses with saved agents have their own files and fields; map the same parts (description, tools, prompt) and check which limits the harness enforces.
