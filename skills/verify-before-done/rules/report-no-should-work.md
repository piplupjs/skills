---
title: Evidence or "Not Verified", Never "Should Work"
impact: HIGH
impactDescription: hedged confidence reads as a pass and hides that nothing ran
tags: report, honesty, flaky, failures
---

## Evidence or "Not Verified", Never "Should Work"

**Impact: HIGH (hedged confidence reads as a pass and hides that nothing ran)**

Every claim about behaviour is either backed by a check you ran, or labelled not verified. Words like "should work", "this fixes it", "looks good", or "probably" in place of evidence are not allowed.

- **Failures**: quote the failing line or assertion; do not summarise it away as "a minor test issue".
- **Flaky results**: say it passed N of M runs, with the failure message, rather than reporting the green run.
- **Partial runs**: a suite that was stopped, skipped, or hung is not a pass. See `escape-stuck-tasks` (`finish-report-the-hang`).

**Incorrect (confidence instead of evidence):**

```text
"The race condition is fixed; it should work now."
```

**Correct (the evidence, including the uncomfortable part):**

```text
"Ran `pnpm test queue.test.ts` 20 times: 19 pass, 1 fails with
'expected 3 jobs, received 2' at queue.test.ts:41. Before the change it failed 7 of 20.
Improved, not fixed; the remaining failure points at the retry timer."
```
