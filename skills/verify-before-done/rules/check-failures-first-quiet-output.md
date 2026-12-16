---
title: Run Failures First, Stop Early, Read Only Failures
impact: MEDIUM
impactDescription: rerunning passing tests and reading thousands of lines of output costs more time than the tests
tags: check, output, bail, last-failed
---

## Run Failures First, Stop Early, Read Only Failures

**Impact: MEDIUM (rerunning passing tests and reading thousands of lines of output costs more time than the tests)**

After a test fails and you change the code, rerun the failed tests first (`pytest --lf`, `jest --onlyFailures`, `playwright test --last-failed`), then the rest. Stop at the first failure (`-x`, `--bail 1`, `-failfast`) while you are still fixing, and use a quiet reporter (`-q --tb=short`, `--reporter=dot`, `--silent`) so the output is the failures, not every passing name.

This changes how the output reads, not what counts as proof. Before reporting done, run the stage without `--bail`, so one failure does not hide others, and still read the summary (`check-read-the-output`).

**Incorrect (everything, at full volume):**

```text
`pytest -v` after each fix: 2,300 lines of PASSED to find the one FAILED; 3m per run.
```

**Correct (failures first, then the full stage once):**

```text
`pytest --lf -x -q --tb=short` -> 1 failed: test_total_rounding (6s). Fixed.
`pytest --lf -q` -> passed. `pytest tests/cart -q` -> 84 passed (11s).
```
