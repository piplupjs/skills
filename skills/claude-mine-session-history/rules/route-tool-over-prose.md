---
title: Prefer a Tool Over a Prose Rule
impact: MEDIUM
impactDescription: a rule in prose is followed most of the time; a check runs every time
tags: route, lint, hooks, automation, enforcement
---

## Prefer a Tool Over a Prose Rule

**Impact: MEDIUM (a rule in prose is followed most of the time; a check runs every time)**

If the same mistake recurs and a machine can detect it, propose the check instead of, or next to, a sentence in AGENTS.md:

| Repeated mistake | Proposal |
|------------------|----------|
| Wrong package manager | `only-allow pnpm` in `preinstall`, or a PreToolUse hook that blocks `npm install` |
| Forbidden import or pattern | A lint rule (`no-restricted-imports`, a custom regex rule) |
| Edits to generated files | A hook or CI check on those paths |
| A multi-step chore done wrong | A script in the repo, then one rule that names it |

Propose it in the table's action column and let the user choose; hooks and settings changes go through the user (`update-config` in Claude Code). Prose stays for judgment calls no tool can check.

**Incorrect (a third reminder for a checkable mistake):**

```markdown
- **IMPORTANT**: never use npm. Really. Use pnpm.
```

**Correct (the check proposed, the rule kept short):**

```text
| Use pnpm, never npm | 4 sessions | package.json: "preinstall": "npx only-allow pnpm";
  AGENTS.md keeps one line naming it |
```
