---
title: Write a Test That Fails Without the Change
impact: CRITICAL
impactDescription: a test that passes either way proves nothing about the change
tags: exercise, testing, regression, tdd
---

## Write a Test That Fails Without the Change

**Impact: CRITICAL (a test that passes either way proves nothing about the change)**

Where the project has tests, add one that targets the change and watch it fail before the fix and pass after. A test you never saw fail may not be testing anything: a wrong assertion, a mocked-out path, or a case that was never broken.

1. Write the test first, or stash the fix and run the new test.
2. Confirm it fails, and for the expected reason (read the message, not just "1 failed").
3. Apply the fix; confirm it passes.
4. Name the test in the report.

If the project has no test setup, do not build one unasked; exercise the path directly (`exercise-run-the-real-path`).

**Incorrect (never seen red):**

```ts
it('rounds totals', () => {
  expect(total([1.005])).toBeDefined()
})
```

Passes before and after the fix; it checks nothing about rounding.

**Correct (red before, green after, for the right reason):**

```ts
it('rounds totals to cents', () => {
  expect(total([1.005, 2.005])).toBe(3.01)
})
```

```text
Before fix: expected 3.01, received 3.0100000000000002. After fix: pass.
```
