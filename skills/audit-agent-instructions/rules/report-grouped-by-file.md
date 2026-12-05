---
title: Report Findings Grouped by File, with Counts
impact: MEDIUM
impactDescription: an unstructured list is hard to approve item by item, and silent edits hide what was removed
tags: report, format, approval, early-exit
---

## Report Findings Grouped by File, with Counts

**Impact: MEDIUM (an unstructured list is hard to approve item by item, and silent edits hide what was removed)**

Present the findings before changing anything:

- **Scope** first: the files audited (`gather-every-source`).
- **One group per file**, each item with its flag (stale, redundant, low-value, verbose, contradiction, session state, tool-enforceable), a one-line reason, and the proposed action. Quote the entry so it can be found.
- **Questions** last: contradictions and unverified entries that need the user.

If fewer than about three items are actionable, say the instructions are in good shape and stop; a near-empty audit is not worth a diff.

Apply what the user approves, then end with counts: deleted, condensed, merged, rewritten, new rules distilled, checks proposed.

**Incorrect (edits made, then summarized vaguely):**

```text
Cleaned up AGENTS.md and memory, removed some outdated stuff.
```

**Correct (approvable items, then counts):**

```text
AGENTS.md
- [stale] "Run `yarn test`": no yarn.lock; repo uses pnpm. Rewrite to `pnpm test`.
- [tool-enforceable] "Never import from src/legacy": ESLint no-restricted-imports covers it. Delete.
memory/branch.md
- [session state] "working on feat/oauth-refresh": merged. Delete (untracked; confirm).

Applied: 2 deleted, 1 rewritten, 0 merged, 0 distilled, 0 checks proposed.
```
