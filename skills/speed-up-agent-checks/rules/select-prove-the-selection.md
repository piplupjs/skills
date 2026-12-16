---
title: Prove the Selection Before Trusting It
impact: HIGH
impactDescription: a selection rule that misses failures turns a fast check into a false pass
tags: select, affected, validation, regression
---

## Prove the Selection Before Trusting It

**Impact: HIGH (a selection rule that misses failures turns a fast check into a false pass)**

An "affected tests" rule (import graph, changed packages, testmon) is a guess about what a change can break. Before agents rely on it, test the guess against history:

1. Take 5 to 10 recent commits whose full CI run failed.
2. For each, run the selection on that commit's diff.
3. Check that the selected tests include the ones that failed.

Misses usually come from what imports do not show: config files, fixtures, snapshots, environment variables, SQL, and code loaded by name. Add those paths to the rule (for example, "a change under `config/` selects everything") and replay again.

Record which commits you replayed. If there is no failure history yet, say the selection is unproven and keep the affected tier wide.

**Incorrect (trusted on sight):**

```text
Switched agents to `jest --findRelatedTests`. Two weeks later a change to
jest.setup.ts broke 40 tests; no test imports it, so none were selected.
```

**Correct (replayed, gap closed):**

```text
Replayed 8 failed CI runs. 7/8 caught. Missed: a7f3c21 changed fixtures/users.json,
which no test imports. Rule now: changes under fixtures/ or jest.setup.ts run the
full unit tier. Replayed again: 8/8.
```
