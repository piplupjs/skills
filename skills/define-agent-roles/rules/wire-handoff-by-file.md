---
title: Chained Roles Hand Off Through Files at Known Paths
impact: MEDIUM
impactDescription: each summary of a summary drops detail; a file is read whole by the next role
tags: wire, handoff, files, pipeline
---

## Chained Roles Hand Off Through Files at Known Paths

**Impact: MEDIUM (each summary of a summary drops detail; a file is read whole by the next role)**

When one role's output is the next role's input, have the first write it to a file at a path both role files name, and the next read that file. The main agent then passes a path, not its own retelling.

- Name the path in both role files (`plan.md` in the task folder, `review.md` next to the diff).
- Keep the file in the shape `contract-output-shape` defines, so the reader can rely on its fields.
- Put working files in a scratch or task folder, not the repo, unless the user wants them kept.

**Incorrect (the main agent retells the plan):**

```text
planner returns 40 lines -> main agent writes the implementer a 6-line summary -> 3 done criteria lost.
```

**Correct (the plan travels as a file):**

```text
planner writes tasks/login-rate-limit/plan.md -> implementer brief: "Do the tasks in tasks/login-rate-limit/plan.md".
```
