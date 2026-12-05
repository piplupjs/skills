---
title: Clear Session Leftovers from Memory
impact: HIGH
impactDescription: memory about finished work is loaded forever and can make the agent resume tasks that are done
tags: judge, memory, session-state, index
---

## Clear Session Leftovers from Memory

**Impact: HIGH (memory about finished work is loaded forever and can make the agent resume tasks that are done)**

Agent memory (for example Claude Code's `~/.claude/projects/<project>/memory/`, with a `MEMORY.md` index) is meant for durable facts and preferences. Flag entries that describe a moment instead:

- **Finished or abandoned work**: "currently migrating auth", "PR #412 is open".
- **Ids and handles that expire**: session ids, branch names that were merged, temporary paths.
- **Broken index**: index lines that point to missing files, and memory files no index line points to.

Propose deleting the first two and repairing the index. A fact that is still true but only reads as session state ("we chose Postgres over Mongo") stays, rewritten as a fact.

**Incorrect (kept because it might be useful):**

```markdown
- [Auth migration](auth-migration.md) — in progress, next step is the session table
- [Branch](branch.md) — working on feat/oauth-refresh
```

**Correct (the durable fact kept, the rest deleted):**

```markdown
- [Auth stack](auth-stack.md) — sessions live in Postgres `sessions`; Redis is cache only
```
