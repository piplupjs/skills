---
title: Parallel Workers Up to the Cores That Are Free
impact: MEDIUM
impactDescription: more workers than free cores is slower, and hides the real bottleneck
tags: setup, parallel, workers, sharding
---

## Parallel Workers Up to the Cores That Are Free

**Impact: MEDIUM (more workers than free cores is slower, and hides the real bottleneck)**

Parallel runs help only when the machine has idle cores and the tests do not share state. Before adding workers:

- Count the cores that are actually free: watchers, a dev server, a database, and other agents already use some.
- Check the tests are isolated (no shared database rows, ports, or temp files). Shared state turns parallel runs into flaky runs.
- Measure with 1, half the cores, and all of them (`measure-same-conditions`); keep the fastest, which is often not the highest.

If parallel runs barely help, the time is in a fixed cost or a single slow test, not in the count of tests.

**Incorrect (more workers on a busy machine):**

```text
Set `pytest -n 16` on an 8-core laptop running Postgres, the dev server and two agents.
Run went from 2m10s to 2m40s and three tests became flaky.
```

**Correct (measured, within the free cores):**

```text
8 cores, 3 busy. -n 1: 2m10s, -n 4: 48s, -n 8: 1m05s. Recorded `-n 4`.
```
