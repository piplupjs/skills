---
title: Check Delegated Work by Its Artifacts, Not Its Summary
impact: HIGH
impactDescription: a subagent reports what it meant to do, not always what it did
tags: check, delegation, subagent, review
---

## Check Delegated Work by Its Artifacts, Not Its Summary

**Impact: HIGH (a subagent reports what it meant to do, not always what it did)**

When a subagent, a script, or another tool did part of the work, its summary is a claim, not evidence. Before passing it on as done, inspect the real output: the diff, the files it wrote, and the behaviour, using the same rules as for your own change.

- Read the diff, not the description of the diff.
- Rerun the key check yourself; do not repeat "tests pass" from the summary.
- Treat a report with no command output as unverified.

**Incorrect (the summary forwarded):**

```text
Subagent: "Migrated all 12 endpoints to the new auth middleware, tests pass."
Agent to user: "Done, all 12 endpoints migrated and tested."
```

**Correct (the artifacts checked):**

```text
`git diff --stat` shows 11 route files changed; `routes/export.ts` still uses the old middleware.
Migrated it, then ran `pnpm test src/routes`: 64/64 pass. Called GET /export without a token: 401.
```
