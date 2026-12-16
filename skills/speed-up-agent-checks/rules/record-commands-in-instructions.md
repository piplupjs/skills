---
title: Write the Exact Command for Each Tier in the Instruction File
impact: HIGH
impactDescription: an agent with no written fast command defaults to the full suite
tags: record, agents-md, scripts, instructions
---

## Write the Exact Command for Each Tier in the Instruction File

**Impact: HIGH (an agent with no written fast command defaults to the full suite)**

Agents run what the project tells them to run, and `npm test` or `pytest` when it says nothing. Add a short section to the instruction file (AGENTS.md, CLAUDE.md, or the file it points to) with:

- the exact command per tier, with a placeholder for the file or test name
- what must already be running (watchers, server, database) and how to start it
- what not to run while iterating ("not `pnpm test`, not `pnpm e2e`; CI runs them")

Back each command with a package script (`test:fast`, `test:affected`) so the line stays short and the flags live in one place. Ask before editing the instruction file if the user has not asked for it.

**Incorrect (no command, or a vague one):**

```markdown
- Make sure tests pass before finishing.
```

**Correct (tiers the agent can copy):**

```markdown
## Checks
- Running in the background: `pnpm dev`, `pnpm tsc -b -w` (start once per session).
- Fast, after each edit: `pnpm test:fast <changed files>` (under 30s).
- Before done: `pnpm test:affected` (under 5 min).
- Never while iterating: `pnpm test`, `pnpm e2e`. CI runs them on every PR.
```
