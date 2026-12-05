---
name: capture-agent-learnings
description: Captures the best practices an agent identified, followed, or created during a task and writes each one as a rule in the project's AGENTS.md under the relevant section. Use when finishing any task in a project that has an AGENTS.md or similar instruction file, after the user corrects the agent's approach, or when the user says "capture learnings", "add that to AGENTS.md", "remember this for next time", "make that a rule", "update the agent instructions", "don't make that mistake again", or "document this convention".
when_to_use: |
  - Finishing a task in a project with an AGENTS.md (or CLAUDE.md, Cursor rules, Copilot instructions), even if the user never mentions learnings
  - The user corrected the approach, or an attempt failed and the fix revealed how this project does things
  - The agent followed or established a convention that is not written down yet
  - User says "capture learnings", "add that to AGENTS.md", "make that a rule", "remember this for next time", or "update the agent instructions"
  - Do NOT use for: per-user preferences (agent memory), task status or changelogs, documenting what the code does (README, docs), or writing a new skill
license: MIT
metadata:
  author: piplupjs
  version: "1.2.0"
---

# Capture Agent Learnings

A project's AGENTS.md is the one memory every agent and teammate shares. When a task teaches something that would change how the next task is done, write it there as a rule before reporting done. Not for per-user memory, task status, or documenting what the code does.

## Workflow

1. **Review**: when the task's work is done, list what the session taught: user corrections, failed attempts and what fixed them, unwritten conventions you followed, decisions you made.
2. **Qualify**: keep only what is durable, not already enforced, and grounded in the session (`qualify-*`). Zero learnings is a normal result.
3. **Route**: a lint rule, hook, script, or check beats prose; a lesson about a skill goes in that skill (`route-*`).
4. **Place**: find the source-of-truth file and the section that fits; search for an existing rule first (`place-*`).
5. **Write**: one imperative bullet with its reason, in the file's own style (`write-*`).
6. **Report**: name each rule, tool, and follow-up; ask before contradicting a rule or adding the anchor line below (`report-*`).

## Anchor

A skill runs only when its description triggers; a line in AGENTS.md is loaded in every session. If the project's instruction file has no capture-learnings rule, ask the user once whether to add this line, and add it only on a yes:

```markdown
- **Capture learnings**: before reporting a task done, use the `capture-agent-learnings` skill to add any best practice you identified, followed or created as a new rule in AGENTS.md under the relevant section.
```

## What Qualifies

| Candidate | Capture? |
|-----------|----------|
| The user corrected the approach | Yes, as the rule they stated |
| A fix found after a failed attempt (command, flag, order of steps) | Yes |
| An unwritten convention seen in the code and followed | Yes, if seen in more than one place |
| A decision made with the user where no convention existed | Yes |
| What was changed in this task | No: git history has it |
| Something the linter, types, or CI already enforce | No |
| A mistake a lint rule, hook, or script could catch | Yes, as that tool, not as prose |
| General good practice any agent already knows | No |
| One user's personal preference | No: agent memory, not a checked-in file |

## Example

Session: the user says "we never edit an applied migration, add a new one".

**Before (dumped at the end of the file, as a story):**

```markdown
## Database
- Migrations live in `db/migrations`.

## Notes
- Today I edited an old migration and the user told me not to do that.
```

**After (one rule, in its section, with its reason):**

```markdown
## Database
- Migrations live in `db/migrations`.
- Never edit an applied migration; add a new one. Applied files are checksummed in production.
```

## Rule Categories by Priority

| Priority | Category | Impact | Prefix |
|----------|----------|--------|--------|
| 1 | Qualify | CRITICAL | `qualify-` |
| 2 | Route | HIGH | `route-` |
| 3 | Place | HIGH | `place-` |
| 4 | Write | HIGH | `write-` |
| 5 | Report | MEDIUM | `report-` |

## Quick Reference

### 1. Qualify (CRITICAL)

- `qualify-durable-beyond-task`: Keep only what changes how a different, future task is done
- `qualify-not-already-enforced`: Skip what a linter, type checker, test, or existing rule already covers
- `qualify-grounded-in-session`: A correction, a failed attempt, a convention found, or a decision made; never general advice

### 2. Route (HIGH)

- `route-tooling-before-prose`: If a lint rule, hook, script, or check can catch it, add or propose that; prose only for judgment
- `route-skill-lessons-to-skill`: A lesson about how a skill works goes in that skill's file, not AGENTS.md
- `route-follow-up-not-rule`: Work too big to do now is reported as a follow-up, never written as a rule

### 3. Place (HIGH)

- `place-source-of-truth-file`: Follow pointer files to AGENTS.md; use the nearest one in a monorepo
- `place-existing-section`: Next to related rules; a new section only when none fits, never a "Learnings" dump
- `place-update-not-duplicate`: Search first; extend or replace the existing rule

### 4. Write (HIGH)

- `write-one-imperative-rule`: One bullet, imperative, with real file names and commands
- `write-include-the-why`: One clause of reason so edge cases can be judged
- `write-match-file-style`: Same bullet format, labels, and tone as the neighbours; no date or author tags

### 5. Report (MEDIUM)

- `report-what-was-added`: One line per rule, tool, and follow-up in the final summary
- `report-ask-before-contradicting`: Ask before overturning a rule or codifying an unconfirmed preference
- `report-offer-anchor-rule`: Offer once to add the standing "Capture learnings" line; add it only on a yes

## How to Use

Read individual rule files for the full rule and examples:

```
rules/qualify-durable-beyond-task.md
```

Section metadata lives in `rules/_sections.md`; new rules start from `rules/_template.md`.
