---
title: Encode It in a Tool Before Writing It as Prose
impact: HIGH
impactDescription: a written rule needs the agent to notice, remember, and comply; a check does not
tags: route, lint, hook, script, ci, enforcement
---

## Encode It in a Tool Before Writing It as Prose

**Impact: HIGH (a written rule needs the agent to notice, remember, and comply; a check does not)**

Agents skip written rules under load; a failing check cannot be skipped. Before writing a learning as a bullet, ask whether a mechanism could catch the mistake:

- a lint or format rule (`no-restricted-imports`, a custom ESLint or Ruff rule)
- a type, schema, or config setting that makes the wrong form fail to build
- a script or package task that does the steps in the right order
- a pre-commit hook, an agent hook, or a CI check

When one fits and is small and in scope (a config line, a short script), add it in this task and say so in the report. When it is larger, report it as a follow-up (`route-follow-up-not-rule`). Either way, AGENTS.md gets at most the command to run, not the rule the tool enforces (`qualify-not-already-enforced`).

Keep prose for what needs judgment: which of two valid designs to pick, when an exception applies, why a convention exists.

**Incorrect (a rule the next agent can still miss):**

```markdown
- Never import from `@/server` in client components; it pulls server code into the bundle.
```

**Correct (the mistake fails lint; the rule is gone):**

```text
Added to eslint.config.js for src/components/**:
  'no-restricted-imports': ['error', { patterns: ['@/server/*'] }]
Report: "Added a lint rule that blocks @/server imports in components; no AGENTS.md line needed."
```
