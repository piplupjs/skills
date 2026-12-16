---
title: Extend or Merge an Existing Role Before Adding One
impact: HIGH
impactDescription: overlapping roles make the router pick the wrong one, and fixes land in one copy only
tags: decide, overlap, routing, duplicates
---

## Extend or Merge an Existing Role Before Adding One

**Impact: HIGH (overlapping roles make the router pick the wrong one, and fixes land in one copy only)**

Before writing a role, list what already exists: the project's agent folder, the user's, agents from installed plugins, and the harness's built-ins (in Claude Code, `Explore` is already read-only search and `Plan` is already a planner). Then:

- Same job, same tools: extend that role with the missing step.
- Same job, different tools: keep one and fix its tools.
- Two roles whose descriptions would both match one request: merge them, or make each description name what the other is for.

**Incorrect (a third reviewer added next to two others):**

```text
.claude/agents/: code-reviewer.md, pr-reviewer.md, + new quality-reviewer.md
All three say "Use to review code". The main agent picks one at random; last week's fix is only in pr-reviewer.
```

**Correct (one reviewer, extended):**

```text
Merged into code-reviewer.md; added the missing step "run the related tests".
Removed pr-reviewer.md after the user agreed.
```
