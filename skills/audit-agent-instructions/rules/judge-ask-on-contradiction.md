---
title: Ask Which Rule Wins When Two Disagree
impact: HIGH
impactDescription: a guessed resolution can delete the rule the team actually follows
tags: judge, contradiction, conflicts, ask-user
---

## Ask Which Rule Wins When Two Disagree

**Impact: HIGH (a guessed resolution can delete the rule the team actually follows)**

Flag any pair of entries that cannot both be followed: AGENTS.md against a memory entry, a pointer file, or a skill; two sections of the same file; two skills.

If the codebase settles it (the config, the lockfile, the CI workflow shows which one is true), say so and propose the fix. Otherwise do not pick: show both entries with their files and ask the user which one wins, then delete or narrow the other. A rule that applies in one place and not another is not a contradiction; reword it so the boundary is explicit.

**Incorrect (resolved silently):**

```text
AGENTS.md says "commit straight to main"; a skill says "always open a PR".
The agent deletes the AGENTS.md line because the skill seems more careful.
```

**Correct (both shown, one question):**

```text
Contradiction: AGENTS.md (Workflow) says "commit straight to main";
skills/ship/SKILL.md says "always open a PR". Which applies in this repo?
```
