---
title: Read the Output, Not Just the Exit Code
impact: HIGH
impactDescription: exit code 0, truncated logs, and "no errors seen" all hide failures
tags: check, output, exit-code, truncation
---

## Read the Output, Not Just the Exit Code

**Impact: HIGH (exit code 0, truncated logs, and "no errors seen" all hide failures)**

Success is what the output says, not the absence of a red line.

- **Exit code**: many tools exit 0 with failures (a script with `|| true`, a runner that only warns, a pipe whose last command succeeded). Read the summary line.
- **Counts**: "0 tests ran", "skipped: 14", or a filter that matched nothing is not a pass.
- **Truncation**: if the output was cut, the failures may be in the part you did not see. Rerun narrower, or write the output to a file and read the end and the summary.
- **The value itself**: for a CLI or API, compare the actual output to the expected result, not just "it printed something".

When a check disagrees with what you expect, suspect the check too: wrong directory, stale build, cached result, a test filter that missed.

**Incorrect (success inferred):**

```text
`pnpm test billing` exited 0, so the fix works.
```

The filter matched no files: "No tests found, exiting with code 0".

**Correct (the result read):**

```text
`pnpm test src/billing` -> "Tests: 48 passed, 48 total". The new test is in the list.
```
