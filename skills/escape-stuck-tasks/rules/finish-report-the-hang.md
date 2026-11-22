---
title: A Hung Check Is Not a Passed Check
impact: MEDIUM
impactDescription: escaping a hang by dropping the check turns a visible delay into an invisible defect
tags: finish, reporting, verification, honesty
---

## A Hung Check Is Not a Passed Check

**Impact: MEDIUM (escaping a hang by dropping the check turns a visible delay into an invisible defect)**

Getting out of a hang is not the same as getting the result the hung step was for. A test run that was stopped did not pass. A build that was abandoned did not succeed. The quickest escape, leaving the step out and reporting the task done, is the one this skill must never produce.

When a step was stopped, skipped, or replaced by a fallback, the report says:

- **What was not verified**, in plain words, first.
- **Why**: what hung, and the cause in one line.
- **What was verified instead**, named as what it is. Unit tests are not the e2e suite.
- **How to run it**: the exact command, and what the user needs to have in place.

And nothing was changed to make the hang go away:

- No test deleted, skipped, or marked `.only` to get a green run.
- No hook bypassed (`--no-verify`), no check turned off in config.
- No `|| true`, no swallowed exit code, no timeout raised in the project's own config to hide a real stall.

If such a change is the right fix, it is proposed to the user as a change, not made as part of escaping.

**Incorrect (the hang is escaped by leaving the check out):**

```text
"All done. The refund flow is implemented and tests pass."
```

The e2e run had been stopped after hanging twice; only the unit tests ran.

**Correct (what was not verified comes first):**

```text
"The refund flow is implemented. Not verified: the e2e suite. It hung twice waiting for the
payment sandbox at sandbox.pay.test, which did not answer a 10 s probe, so I stopped it.
Verified instead: type-check clean, 31 unit tests for the refund module pass.
To run the e2e check once the sandbox is reachable: `pnpm test:e2e tests/e2e/refund.spec.ts`."
```
