---
title: Split Checks Into Tiers With Time Budgets
impact: HIGH
impactDescription: without a fast tier, every check is the full suite
tags: select, tiers, affected, budget
---

## Split Checks Into Tiers With Time Budgets

**Impact: HIGH (without a fast tier, every check is the full suite)**

Define three tiers, each with a command and a time budget:

| Tier | Runs | Budget | When |
|------|------|--------|------|
| Fast | The test file or test name for the changed code, plus type check of the changed package | Under 30s | After every edit |
| Affected | Tests that import the changed files, or the changed packages and their dependents | Under 5 min | Before reporting done |
| Full | Everything, including E2E | Any | CI, or a change to shared code (auth, schema, a widely used util) |

Within a tier, run previously failing tests first and stop at the first failure (`--lf`, `--bail`), and use a quiet reporter so the agent reads failures, not thousands of passing lines. Commands per tool: `_fast-commands.md`.

When a tier goes over its budget, fix that (`setup-*`, `select-maintain-tiers`) rather than raising the budget.

**Incorrect (one tier):**

```text
AGENTS.md: "Run `pnpm test` before finishing."   -> 6m20s after every edit
```

**Correct (three tiers, each with a budget):**

```text
Fast (<30s):      pnpm vitest related <changed files> --run --bail 1 --reporter=dot
Affected (<5m):   pnpm turbo run test --filter=...[HEAD^1]
Full:             CI on every PR; locally only for changes under src/shared or prisma/
```
