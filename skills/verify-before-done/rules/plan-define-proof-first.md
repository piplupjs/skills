---
title: Decide What Proves Success Before Changing Anything
impact: CRITICAL
impactDescription: a check picked after the code is written tends to be one that already passes
tags: plan, acceptance, proof, workflow
---

## Decide What Proves Success Before Changing Anything

**Impact: CRITICAL (a check picked after the code is written tends to be one that already passes)**

Before the first edit, write down two things:

- **The observable result**: what a person would see if the task were done. Output, a status code, a row in a table, a button that now works.
- **How to get it**: the exact command, request, or page action that shows it, and whether it can run here.

If you cannot name either, the task is not understood yet: ask, or read more, before editing. If the check cannot run in this environment, know that now, so the report can say so (`report-handoff-steps`) instead of discovering it at the end.

**Incorrect (the check is chosen after the fact):**

```text
Task: "CSV export should include the currency column."
The agent edits exportCsv(), then runs `pnpm typecheck`, sees it pass, reports done.
```

**Correct (the proof is named first):**

```text
Proof: `pnpm cli export --format csv --out /tmp/o.csv` writes a header containing "currency",
and each row has a value in that column.
The agent runs it before the change (no column), makes the change, runs it again (column present).
```
