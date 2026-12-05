---
title: Condense Verbose Rules Where They Stand
impact: MEDIUM
impactDescription: padding costs context in every session and hides the instruction inside the story
tags: fix, verbose, condense, wording
---

## Condense Verbose Rules Where They Stand

**Impact: MEDIUM (padding costs context in every session and hides the instruction inside the story)**

When a rule passes the quality bar but uses more words than it needs, rewrite it in place: one imperative sentence with real names, plus one clause of reason. Keep its position and the file's bullet style so the diff stays readable.

Cut history ("we used to..."), hedges ("try to", "where possible"), restated reasons, and examples the rule does not need. Keep the reason; it is what lets the agent judge edge cases.

**Incorrect (a story around one instruction):**

```markdown
- In the past we had a few incidents where people ran migrations directly
  against production, which caused downtime, so going forward please try to
  always make sure migrations are applied via the deploy pipeline instead.
```

**Correct (the same rule, condensed):**

```markdown
- Apply migrations only through the deploy pipeline; manual runs against production have caused downtime.
```
