---
title: Hold Every Line to the Quality Bar
impact: CRITICAL
impactDescription: lines the agent does not need dilute the ones it does, and long files get skimmed
tags: judge, quality-bar, low-value, pruning
---

## Hold Every Line to the Quality Bar

**Impact: CRITICAL (lines the agent does not need dilute the ones it does, and long files get skimmed)**

A line stays only if both hold:

1. **The agent would reliably get it wrong without it.** Project-specific choices, locations, commands, and traps qualify. General good practice that any capable agent already follows does not.
2. **It matters.** It comes up in most sessions or most tasks of its kind, or getting it wrong causes real damage (data loss, a broken deploy, hours of rework).

Flag a line that fails either test as low-value and propose deleting it. A lean file that is read in full beats a complete one that is skimmed.

**Incorrect (kept because it is true):**

```markdown
## Code
- Write clear, readable code with meaningful names.
- Handle errors properly.
- Never run `pnpm db:reset` against `DATABASE_URL`; it points at the shared staging database.
```

**Correct (only the line the agent could not guess, and that is costly to miss):**

```markdown
## Code
- Never run `pnpm db:reset` against `DATABASE_URL`; it points at the shared staging database.
```
