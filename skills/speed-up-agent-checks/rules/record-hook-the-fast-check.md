---
title: Run the Fast Tier From a Hook
impact: MEDIUM
impactDescription: a check the harness runs cannot be skipped or swapped for a slower one
tags: record, hooks, automation
---

## Run the Fast Tier From a Hook

**Impact: MEDIUM (a check the harness runs cannot be skipped or swapped for a slower one)**

When the agent supports hooks (Claude Code `PostToolUse` on edit tools, or a similar post-edit hook), run the fast tier for the edited file automatically and return only failures. The agent then gets feedback on every edit without choosing a command, and never picks the full suite by habit.

Keep the hook within the fast budget, scoped to the edited file, and quiet on success. A hook that takes a minute or prints every passing test slows every edit instead. Ask the user before adding a hook; it changes their settings and runs on every edit.

**Incorrect (the hook runs everything):**

```json
{ "matcher": "Edit|Write", "hooks": [{ "type": "command", "command": "pnpm test" }] }
```

**Correct (the edited file's tests, failures only):**

```json
{ "matcher": "Edit|Write", "hooks": [{ "type": "command",
  "command": "node scripts/fast-check.mjs", "timeout": 30 }] }
```

```text
scripts/fast-check.mjs reads the edited path from the hook's JSON input,
runs `vitest related <path> --run --bail 1 --reporter=dot`, prints nothing on pass,
and the failing test names and first error on fail.
```
