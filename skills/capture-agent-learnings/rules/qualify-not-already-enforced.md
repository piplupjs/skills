---
title: Skip What Is Already Enforced
impact: CRITICAL
impactDescription: a rule that restates a tool drifts out of date and doubles the reading
tags: qualify, linter, ci, redundancy
---

## Skip What Is Already Enforced

**Impact: CRITICAL (a rule that restates a tool drifts out of date and doubles the reading)**

Do not write a rule for something a linter, formatter, type checker, test, or CI step already enforces. The tool is the source of truth; a prose copy of it goes stale the day the config changes. Before adding a rule, check the lint and format config, the compiler settings, the CI workflow, and the rest of AGENTS.md.

Capture what tools cannot see: which of two valid options this project picks, where things live, the order of steps, and which command to run.

When a tool exists but must be run by hand, capture the command, not the rule it checks.

**Incorrect (Prettier already enforces this):**

```markdown
- Use single quotes and no semicolons.
```

**Correct (the step the agent has to take):**

```markdown
- **Formatting**: run `pnpm format` before committing; CI rejects unformatted files.
```
