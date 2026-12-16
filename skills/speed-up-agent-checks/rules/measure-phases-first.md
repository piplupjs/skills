---
title: Time Each Phase Before Changing Anything
impact: CRITICAL
impactDescription: a fix aimed at the wrong phase saves nothing, and the tests are usually the smallest phase
tags: measure, baseline, profiling
---

## Time Each Phase Before Changing Anything

**Impact: CRITICAL (a fix aimed at the wrong phase saves nothing, and the tests are usually the smallest phase)**

Make one trivial change (a comment or a string) and time each phase of the check on its own: install, build, type check, app or database start, test-runner start, the tests, and the agent's own time reading output. Run it three times and keep the median; the first run is often cold.

Most runners report their own split: Jest and Vitest print setup and transform time, pytest has `--durations=10`, Go prints per-package time. When a runner does not, time the phases as separate commands rather than guessing from the total.

Write the numbers down. They pick the first fix and they are the "before" in the final report.

**Incorrect (fixing what feels slow):**

```text
"Tests are slow, so I added pytest-xdist with -n 8."
Total went from 3m02s to 2m55s: 2m20s of it was Docker Compose and migrations.
```

**Correct (the split first):**

```text
One-line change, median of 3:
  docker compose up + migrate   2m20s
  pytest collection             18s
  tests                         24s
First fix: keep the database running and reset it per test, not per run.
```
