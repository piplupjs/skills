---
title: Fix the Output Shape, With Evidence per Claim and a "Not Checked" Line
impact: HIGH
impactDescription: free-form prose loses detail at the handoff, and silence reads as approval
tags: contract, output, evidence, handoff
---

## Fix the Output Shape, With Evidence per Claim and a "Not Checked" Line

**Impact: HIGH (free-form prose loses detail at the handoff, and silence reads as approval)**

The caller sees only what the role returns. Define it as fields, not a style:

- One item per line, with the same fields every time, so the next step can read it and the user can scan it.
- Evidence for each claim: the `file:line`, the command and its output, or the input that breaks it. A claim without one is marked unverified.
- A final "Not checked:" line naming what the role could not verify. "Nothing" is a valid answer; a missing line is not.

**Incorrect (prose):**

```markdown
Output: a summary of your review.
```

**Correct (fields, evidence, gaps):**

```markdown
Output, one finding per line:
file:line | high/medium/low | what breaks | input that breaks it | verified yes/no
Then: "Not checked: <what you could not run or read, or nothing>".
```
