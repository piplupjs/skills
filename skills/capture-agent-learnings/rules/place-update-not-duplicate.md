---
title: Update an Existing Rule Instead of Adding a Second
impact: HIGH
impactDescription: two rules on one topic drift apart and leave the next agent to guess
tags: place, duplicates, conflicts, maintenance
---

## Update an Existing Rule Instead of Adding a Second

**Impact: HIGH (two rules on one topic drift apart and leave the next agent to guess)**

Search the file for the rule's key terms (the command, the file name, the concept) before writing.

- **The same rule exists**: add nothing.
- **A related rule exists**: extend it in place so the topic stays in one bullet.
- **A rule contradicts the learning**: replace it; never leave both. Check with the user first (`report-ask-before-contradicting`).
- **A rule turned out stale or wrong during the task**: fix or remove it. Correcting a bad rule is a learning too.

**Incorrect (a second bullet on the same topic, far from the first):**

```markdown
## Commands
- Use `pnpm test` to run tests.

## Packages
- Run tests with `pnpm test --filter <pkg>` for a single package.
```

**Correct (the existing bullet extended):**

```markdown
## Commands
- **Tests**: `pnpm test` runs everything; `pnpm test --filter <pkg>` runs one package.
```
