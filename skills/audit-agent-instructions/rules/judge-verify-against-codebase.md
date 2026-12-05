---
title: Verify Every Name Against the Codebase
impact: CRITICAL
impactDescription: a stale rule sends the agent to files and commands that no longer exist; a wrongly deleted one loses a true rule
tags: judge, stale, verification, search
---

## Verify Every Name Against the Codebase

**Impact: CRITICAL (a stale rule sends the agent to files and commands that no longer exist; a wrongly deleted one loses a true rule)**

For each entry that names a file, directory, script, command, flag, package, tool, or past decision, check that it still exists before judging it. Search the repo (file search, content search, `package.json` scripts, CI config, lockfiles); do not decide from memory or from how the name sounds.

- **Exists and matches**: keep.
- **Renamed or moved**: rewrite with the current name.
- **Gone**: flag as stale and propose deleting, or rewriting if the rule still applies to its replacement.
- **Cannot tell** (external service, decision with no trace in the repo): leave it and list it as unverified in the report.

This is the only part of the audit that needs per-file tool calls.

**Incorrect (judged by guess):**

```text
"`scripts/seed.ts` sounds old, flagging as stale."
```

**Correct (checked, then judged):**

```text
Searched for seed scripts: `scripts/seed.ts` is gone; `package.json` has
"db:seed": "tsx db/seed.ts". Rewrite the rule to use `pnpm db:seed`.
```
