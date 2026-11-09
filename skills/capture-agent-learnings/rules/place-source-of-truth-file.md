---
title: Write to the Source-of-Truth File
impact: HIGH
impactDescription: a rule in a pointer file or the wrong package is never read by the agent that needs it
tags: place, agents-md, claude-md, monorepo
---

## Write to the Source-of-Truth File

**Impact: HIGH (a rule in a pointer file or the wrong package is never read by the agent that needs it)**

Find the file the project treats as the single source of its conventions before writing anything.

- **Pointer files**: when `CLAUDE.md`, `GEMINI.md`, or a similar file only points at AGENTS.md (`@AGENTS.md`, "read AGENTS.md"), edit AGENTS.md and leave the pointer alone.
- **Monorepos**: use the nearest AGENTS.md above the files the rule is about. Repo-wide rules go in the root file.
- **No AGENTS.md**: use the instruction file the project already has (`CLAUDE.md`, `.cursor/rules/`, `.github/copilot-instructions.md`). Do not create an AGENTS.md unasked; mention in the report that none exists.
- **Not agent memory**: a project convention belongs in the checked-in file, where every agent and teammate gets it. Private per-user memory is for one user's preferences.

The file is checked in and read by everyone: never put secrets, tokens, or personal data in a rule.

**Incorrect (the pointer file grows its own rules):**

```text
CLAUDE.md contains only "@AGENTS.md".
The agent appends the new rule to CLAUDE.md.
Codex and Cursor never see it.
```

**Correct (the rule lands where every agent reads):**

```text
The agent adds the rule to AGENTS.md under the section that fits.
CLAUDE.md stays a one-line pointer.
```

Reference: [AGENTS.md](https://agents.md)
