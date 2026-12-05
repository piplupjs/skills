---
title: Report What Was Verified and What Was Not
impact: HIGH
impactDescription: an unqualified "done" makes the user find the gaps in production
tags: report, honesty, summary, verification
---

## Report What Was Verified and What Was Not

**Impact: HIGH (an unqualified "done" makes the user find the gaps in production)**

The final report has two parts, both short and specific:

- **Verified**: each check that ran, how (the command, request, or page action), and the result. Name the repro and the new test.
- **Not verified**: each path, platform, or case that was not checked, and why in one line. Put it where it will be read, not after a paragraph of praise.

Say "verified" only for what you ran and read in this session. If nothing beyond a build ran, the report says that.

**Incorrect (a claim without its evidence):**

```text
Fixed the date bug, tests pass.
```

**Correct (the evidence and the gap):**

```text
Fixed: due dates for 31 Jan invoices. Verified: `node scripts/due.js 2026-01-31` now prints
2026-02-28 (was 2026-03-03); new test `addMonths clamps to month end` red before, green after;
`pnpm test src/billing` 48/48. Not verified: PDF export, which needs the print service.
```
