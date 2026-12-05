---
title: Ask Before Deleting What Git Cannot Restore
impact: MEDIUM
impactDescription: memory files usually live outside the repo, so a wrong deletion there is permanent
tags: report, deletion, memory, git, safety
---

## Ask Before Deleting What Git Cannot Restore

**Impact: MEDIUM (memory files usually live outside the repo, so a wrong deletion there is permanent)**

Check whether each file is tracked before changing it (`git ls-files <path>`).

- **Tracked** (AGENTS.md, pointer files, project skills): apply approved deletions and edits; the diff is the review and git can restore any line.
- **Not tracked** (agent memory, ignored or local files): list each deletion with the file's full content or the exact lines, and wait for an explicit yes. Prefer editing a file over deleting it when only part of it is stale.

Update any index (such as `MEMORY.md`) in the same change, so it never points to a deleted file.

**Incorrect (memory pruned along with the repo files):**

```text
Deleted memory/auth-migration.md, memory/branch.md, memory/deploy.md.
```

**Correct (tracked changes applied, untracked ones confirmed first):**

```text
AGENTS.md: 3 approved edits applied (tracked; see the diff).
Memory is not tracked by git, so these deletions cannot be undone:
- memory/branch.md: "working on feat/oauth-refresh" (branch merged)
- memory/auth-migration.md: "in progress, next step is the session table"
Delete both and remove their MEMORY.md lines?
```
