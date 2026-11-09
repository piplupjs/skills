---
title: Keep Only What Outlives the Task
impact: CRITICAL
impactDescription: task notes in AGENTS.md cost context in every future session
tags: qualify, durable, scope, noise
---

## Keep Only What Outlives the Task

**Impact: CRITICAL (task notes in AGENTS.md cost context in every future session)**

AGENTS.md is loaded at the start of every session, so each line is paid for again and again. A learning earns a line only if it would change how a different, future task is done. Ask: would an agent starting an unrelated task next month act differently because of this line? If not, leave it out.

Leave out:

- What was changed or fixed in this task. Git history and the PR already record it.
- Status and plans: what is done, what is next.
- A one-off fix for a bug that no longer exists.
- Facts that only matter inside the files this task touched.

Zero learnings is a normal result. Never invent a rule to have something to add.

**Incorrect (a changelog entry and a status note):**

```markdown
- Fixed the login redirect bug by adding a null check in `auth.guard.ts`.
- The invoices migration is done; PDF export is next.
```

**Correct (the durable rule behind the fix):**

```markdown
- **Guards**: read the user from `request.user`, never from the session cookie; API-key requests have no cookie.
```
