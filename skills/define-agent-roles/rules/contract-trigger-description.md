---
title: Write the Description as What, When, and Not-For
impact: MEDIUM-HIGH
impactDescription: the description is how the main agent picks a role; a vague one is called at the wrong time or never
tags: contract, description, routing, triggers
---

## Write the Description as What, When, and Not-For

**Impact: MEDIUM-HIGH (the description is how the main agent picks a role; a vague one is called at the wrong time or never)**

The main agent chooses a saved role by matching the task against its description. Write it in three parts:

1. **What**: the job in one sentence, with the object it works on (a diff, a plan, a failing test).
2. **When**: the moment in the workflow it fits ("after an implementation step", "before merging changes to auth").
3. **Not for**: the nearest other role's job, so the two do not both match.

**Incorrect (an adjective, no moment):**

```markdown
description: Expert QA agent.
```

**Correct (what, when, not-for):**

```markdown
description: Run the checks for a finished change and report pass/fail with output. Use after implementation and review, before reporting done. Not for finding bugs by reading code (code-reviewer).
```
