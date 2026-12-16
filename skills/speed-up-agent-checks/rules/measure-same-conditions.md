---
title: Compare Before and After Under the Same Conditions
impact: CRITICAL
impactDescription: a warm cache or an idle machine can look like a fix that did nothing
tags: measure, comparison, cache, benchmark
---

## Compare Before and After Under the Same Conditions

**Impact: CRITICAL (a warm cache or an idle machine can look like a fix that did nothing)**

A speed-up is real only when the before and after runs differ in the one thing you changed. Keep these the same:

- the machine and its load (no build or second agent running in parallel)
- the cache state: both cold or both warm, said which
- the change being checked, and the command that checks it
- the number of runs; report the median, not the best

Also confirm the faster run still checks the same thing: the same tests pass, and a deliberately broken line still fails. A check that got faster by testing less is a selection change, and it needs `select-prove-the-selection`.

**Incorrect (warm after, cold before):**

```text
Before: 3m10s (fresh clone). After switching to SWC: 41s (second run). "4x faster."
```

**Correct (same state, same change, same count):**

```text
Warm cache, one-line change in src/cart/total.ts, median of 3:
  before (babel-jest)  1m52s
  after  (@swc/jest)   38s
Same 412 tests pass; reverting the fix in total.ts still fails cart.test.ts.
```
