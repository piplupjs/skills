---
title: Distill Only from Evidence; Merge Narrow Rules into Broad Ones
impact: MEDIUM
impactDescription: an audit that invents rules grows the file it was meant to shrink
tags: fix, distill, merge, principles
---

## Distill Only from Evidence; Merge Narrow Rules into Broad Ones

**Impact: MEDIUM (an audit that invents rules grows the file it was meant to shrink)**

An audit removes more than it adds. Two moves are allowed:

- **Distill**: propose a new rule only when two or more existing entries are cases of the same unstated rule, the rule changes how future work is done, and no existing rule already says it. The new rule replaces the entries it came from; name them as evidence in the report.
- **Merge**: when one rule is a specific case of a broader one, fold any detail worth keeping into the broader rule and delete the narrow one.

Do not add rules from general knowledge, and do not restate an existing rule for a new area.

**Incorrect (three narrow rules kept side by side):**

```markdown
- Read `DATABASE_URL` from `src/env.ts`, not `process.env`.
- Read `STRIPE_KEY` from `src/env.ts`.
- Never use `process.env` in `src/api/`.
```

**Correct (the one rule they were cases of):**

```markdown
- Read environment variables only through `src/env.ts`; it validates them at startup.
```
