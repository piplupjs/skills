---
title: Widen the Checks in Stages
impact: HIGH
impactDescription: starting with the full suite makes every check slow and buries the failure that matters
tags: check, scope, tests, speed
---

## Widen the Checks in Stages

**Impact: HIGH (starting with the full suite makes every check slow and buries the failure that matters)**

Run the narrowest check that can fail first, and widen only after it passes:

1. **Static, cheapest first**: a type check or lint of the changed files. A failure here is found in seconds. A pass is not proof (`exercise-compile-is-not-proof`).
2. **The one test**: the test that proves the change, by file and name.
3. **The area**: the tests for the changed module and its direct callers (`check-run-related-tests`).
4. **Wider**: the affected or full suite, only when the change touches shared code, or the project's instructions say so.

Stop at the first stage that fails, fix it, and restart from that stage, not from the top of the full suite. If the project lists tier commands in its instruction file, use them. If a narrow check takes minutes, the loop itself is slow: see `speed-up-agent-checks`.

**Incorrect (full suite after every edit):**

```text
Edit 1: `pnpm test` 6m10s, 1 failure in cart.test.ts. Edit 2: `pnpm test` 6m05s ...
```

**Correct (narrow first, widen once):**

```text
`tsc -p packages/cart` clean (4s).
`vitest run src/cart/total.test.ts -t "discount over 100"` fails, fixed, passes (2s).
`vitest related src/cart/total.ts --run` 46/46 pass (9s).
Not shared code, so the full suite is left to CI.
```
