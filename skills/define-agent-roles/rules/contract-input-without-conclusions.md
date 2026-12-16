---
title: Define the Input, and Keep the Author's Conclusion Out of It
impact: HIGH
impactDescription: a checking role given the author's verdict tends to return it confirmed
tags: contract, input, anchoring, review
---

## Define the Input, and Keep the Author's Conclusion Out of It

**Impact: HIGH (a checking role given the author's verdict tends to return it confirmed)**

Write down what the role receives and what it must not receive. For roles that check work (reviewer, verifier, auditor), the input is the artifact and the intent: the diff, the files, the acceptance criteria. Not the author's explanation of why it is correct, and not "confirm this works". Tell the role to ignore such notes if they arrive anyway.

For roles that produce work (planner, implementer), list what they need to start: the goal, the constraints, the files, and what is out of scope.

How to brief one call well is in `claude-delegate-and-budget` (`decide-delegate-for-fresh-eyes`, `brief-like-a-peer`); this rule fixes the input in the role itself, so every caller passes the same thing.

**Incorrect (input left open):**

```markdown
Review the change the caller describes.
```

**Correct (input fixed, conclusion excluded):**

```markdown
Input: the diff (`git diff <base>...HEAD`) and the task's acceptance criteria.
Ignore any note from the caller on why the change is correct; judge the diff alone.
```
