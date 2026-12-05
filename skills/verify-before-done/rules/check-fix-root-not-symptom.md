---
title: Fix the Root Cause, Not the Symptom
impact: HIGH
impactDescription: a green run bought by hiding the failure leaves the bug and removes the alarm
tags: check, root-cause, tests, honesty
---

## Fix the Root Cause, Not the Symptom

**Impact: HIGH (a green run bought by hiding the failure leaves the bug and removes the alarm)**

Ask why the failure happens until you reach the cause, and fix it there. A change that makes the check pass without fixing the cause is not a fix:

- Catching and ignoring the error, or adding a null guard that only silences a crash.
- Skipping, deleting, or `.only`-ing a test; loosening an assertion to match wrong output.
- Updating a snapshot without reading what changed.
- `|| true`, `--no-verify`, or turning a check off in config.

Then look for the same pattern elsewhere (search for it) and fix or mention the other instances. If a symptom guard really is the right call (a third-party bug you cannot fix), propose it to the user as that, with the reason.

**Incorrect (the symptom silenced):**

```ts
try {
  return parsePrice(row.price)
} catch {
  return 0
}
```

The test is green; every malformed price is now silently free.

**Correct (the cause fixed):**

```text
Cause: the importer passed "1,299.00" with a thousands separator. Fixed parsePrice to
strip separators for the configured locale; added a test for "1,299.00" -> 1299.
Same pattern in parseTax(): fixed and tested too.
```
