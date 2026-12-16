---
title: Fix Each Miss With One Specific Line, and Retire Idle Roles
impact: MEDIUM
impactDescription: more persona text does not fix a miss, and unused roles still cost routing and attention
tags: maintain, drift, retire, learnings
---

## Fix Each Miss With One Specific Line, and Retire Idle Roles

**Impact: MEDIUM (more persona text does not fix a miss, and unused roles still cost routing and attention)**

When a role misses something or oversteps:

- Add one specific Do or Do NOT line that would have prevented it, or tighten its tools. Not "be more thorough".
- If the fix is know-how other roles need too, put it in the skill the role names, not in the role (`contract-skills-not-persona`).
- Rerun its planted-fault case after the edit (`maintain-test-with-planted-fault`).

Retire a role, with the user's agreement, when it is never picked, when its output is always ignored or redone, or when another role now does its job.

**Incorrect (adjectives added):**

```markdown
You are an EXTREMELY thorough reviewer. Be very careful and check everything.
```

**Correct (the miss turned into a checkable step):**

```markdown
Do: for each changed function, open every caller (`grep -rn "<name>("`) and check it handles the new return value.
```
