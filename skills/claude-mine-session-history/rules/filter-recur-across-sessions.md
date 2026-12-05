---
title: Keep What Recurs Across Sessions
impact: CRITICAL
impactDescription: one-off incidents turned into rules bloat every future session's context
tags: filter, frequency, recurrence, noise
---

## Keep What Recurs Across Sessions

**Impact: CRITICAL (one-off incidents turned into rules bloat every future session's context)**

The archive is mined for patterns, not incidents. After merging the workers' notes, count distinct sessions per finding:

- **2+ sessions**: a candidate. The user had to say it more than once, so it was not obvious.
- **1 session**: drop it, unless it shows an existing rule is wrong (`filter-stale-rule-always-counts`) or the user said it should always apply ("from now on", "every time").
- **Same session, repeated**: counts once. A long argument about one bug is one incident.

Merge findings that are the same rule in different words before counting.

**Incorrect (every correction becomes a candidate):**

```text
| Rename userNmae to userName      | 1 session | AGENTS.md |
| Use pnpm, never npm              | 3 sessions | AGENTS.md |
| Put the button on the left       | 1 session | AGENTS.md |
```

**Correct (only the recurring rule survives):**

```text
| Use pnpm, never npm | 3 sessions: "use pnpm not npm", "again, pnpm" | AGENTS.md, Commands |
Dropped as one-offs: 2 (a typo fix, one layout choice)
```
