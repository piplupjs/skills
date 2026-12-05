---
title: Report Unfinished Work as a Follow-Up, Not a Rule
impact: MEDIUM
impactDescription: a rule that promises future work is read in every session and never acted on
tags: route, follow-up, backlog, todo
---

## Report Unfinished Work as a Follow-Up, Not a Rule

**Impact: MEDIUM (a rule that promises future work is read in every session and never acted on)**

Some learnings point at work, not at a convention: a lint rule that needs a plugin, a flaky test to fix, a script worth writing, a rule that turned out wrong in a way this task cannot settle. Do not write these into AGENTS.md as "TODO" or "should eventually" lines. Name them in the final report as follow-ups, with what to do and why, so the user can schedule them or file an issue.

When a temporary workaround is needed until the follow-up lands, write the workaround as a normal rule and name the follow-up that will retire it.

**Incorrect (a wish stored as a rule):**

```markdown
- TODO: we should add a lint rule for raw `fetch` calls at some point.
```

**Correct (the work goes to the report):**

```text
Follow-up: add an ESLint rule that bans raw `fetch` outside src/lib/http.ts.
Two components this week bypassed the retry wrapper.
```
