---
title: Run the Related Existing Tests
impact: HIGH
impactDescription: a fix that breaks the neighbouring behaviour is a new bug
tags: check, regression, tests, scope
---

## Run the Related Existing Tests

**Impact: HIGH (a fix that breaks the neighbouring behaviour is a new bug)**

After the new check passes, run the existing tests around the change to catch regressions. Scope them sensibly:

- The test files for the module you changed, and for its direct callers.
- The project's fast suite if it runs in minutes.
- The full or e2e suite when the change is cross-cutting (shared util, schema, auth), or when the project's instructions say to.

Run long suites with a deadline (see `escape-stuck-tasks`). If something was already failing before your change, show that (run it on the unchanged code) and say so, rather than either fixing it silently or claiming it is unrelated without evidence.

**Incorrect (only the new test):**

```text
"New test passes." The change was to formatDate(), used by 14 files; nothing else ran.
```

**Correct (new test plus the neighbours):**

```text
New test passes. `pnpm test src/utils src/invoices src/reports`: 131/131 pass.
`report.snapshot.test.ts` was already failing on main (same diff before my change); left as is.
```
