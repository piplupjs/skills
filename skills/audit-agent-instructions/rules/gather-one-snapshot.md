---
title: Read One Snapshot, Not File by File
impact: MEDIUM
impactDescription: dozens of small reads spend the audit's budget on loading text instead of verifying it
tags: gather, snapshot, efficiency, subagent
---

## Read One Snapshot, Not File by File

**Impact: MEDIUM (dozens of small reads spend the audit's budget on loading text instead of verifying it)**

Concatenate every gathered file into one snapshot, each preceded by a header line with its path (for example `=== memory/testing.md ===`), and write it to a scratch or temp location outside the repo. Read that one file to judge entries and spot duplicates across files.

If a reviewer or subagent does the audit, hand it the snapshot path and the codebase root, and tell it to search the codebase only to verify names (`judge-verify-against-codebase`), not to reopen the instruction files.

**Incorrect (one read per file, then the same files again to compare):**

```text
Read AGENTS.md, Read CLAUDE.md, Read memory/MEMORY.md, Read memory/a.md,
Read memory/b.md, ... Read skills/x/SKILL.md, then reopen three to compare.
```

**Correct (one snapshot; tool calls go to verification):**

```text
Wrote /tmp/instructions-snapshot.md (14 files, path headers).
Read it once; searched the repo for the 11 names the rules mention.
```
