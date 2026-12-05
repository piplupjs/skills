---
title: Keep One Copy of Each Rule, in the Source of Truth
impact: CRITICAL
impactDescription: two copies drift apart, and the agent cannot tell which one is current
tags: judge, redundant, duplicates, memory, source-of-truth
---

## Keep One Copy of Each Rule, in the Source of Truth

**Impact: CRITICAL (two copies drift apart, and the agent cannot tell which one is current)**

Look for the same rule said twice, within one file and across files: AGENTS.md and a pointer file, AGENTS.md and a memory entry, AGENTS.md and a skill. Compare meaning, not wording.

Keep the copy in the file that owns the topic and delete the rest:

- **Project conventions** belong in AGENTS.md; delete the memory or pointer-file copy.
- **One user's preferences** belong in memory; delete them from AGENTS.md (or ask, if the team may share them).
- **Procedure a skill already teaches**: keep the skill, and at most a one-line pointer to it in AGENTS.md.

If the copies differ in detail, merge the detail into the kept copy first.

**Incorrect (memory repeats AGENTS.md, with an older flag):**

```markdown
<!-- AGENTS.md -->
- **Tests**: `pnpm test --run` runs the suite once.

<!-- memory/testing.md -->
- Run tests with `pnpm test --watch=false`.
```

**Correct (one copy, in AGENTS.md; the memory file is deleted):**

```markdown
<!-- AGENTS.md -->
- **Tests**: `pnpm test --run` runs the suite once.
```
