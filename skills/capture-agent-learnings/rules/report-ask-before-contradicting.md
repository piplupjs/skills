---
title: Ask Before Overturning a Rule
impact: MEDIUM
impactDescription: one remark turned into a rule can undo a convention the whole team relies on
tags: report, confirm, conflicts, preferences
---

## Ask Before Overturning a Rule

**Impact: MEDIUM (one remark turned into a rule can undo a convention the whole team relies on)**

Write without asking when the learning is additive and grounded in the session. Ask first, with the proposed wording, when any of these hold:

- It contradicts or weakens a rule already in the file.
- It is a preference inferred from a single remark that may have been a one-off.
- It changes how the whole team works (branching, commits, releases, review).
- It loosens a safety rule (what may be deleted, deployed, or pushed).

One question, then act on the answer. If the user is not there to answer, leave the file unchanged and put the proposed rule in the report.

**Incorrect (a one-off turned into the convention):**

```text
AGENTS.md: "Squash-merge all PRs."
User, once: "just merge this one normally."
The agent rewrites the rule to "Use merge commits."
```

**Correct (the conflict is surfaced):**

```text
Agent: "AGENTS.md says to squash-merge all PRs. Should I change that rule
to allow merge commits, or was this a one-off?"
```
