---
title: Add a Role Only When It Changes What the Agent Sees, Can Do, or Returns
impact: CRITICAL
impactDescription: a role that only renames the agent adds a handoff and tokens and returns the same work
tags: decide, split, persona, roles
---

## Add a Role Only When It Changes What the Agent Sees, Can Do, or Returns

**Impact: CRITICAL (a role that only renames the agent adds a handoff and tokens and returns the same work)**

Human teams split roles by skill and headcount. Agents share the same model, so a new role helps only through one of three levers:

1. **Sees**: a fresh or narrower context, such as a reviewer that never saw the author's reasoning.
2. **Can do**: different tools or permissions, such as an auditor with no write access.
3. **Returns**: a fixed output another step depends on, such as pass/fail per check.

If the proposed role changes none of these, put its checklist in the main agent's instructions or a skill instead. Org-chart titles (CEO, Scrum Master, "senior architect") usually fail the test.

**Incorrect (three roles that differ only by title):**

```text
backend-dev, frontend-dev, fullstack-dev: same tools, same context, same output (a diff).
```

**Correct (one implementer, plus a role that changes what it can do and returns):**

```text
implementer: edits code, returns a diff.
reviewer: read-only, sees only the diff, returns findings with failure scenarios.
Backend and frontend conventions live in skills the implementer follows.
```
