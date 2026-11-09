---
title: Include the Reason in One Clause
impact: HIGH
impactDescription: a rule without a reason is misapplied at the edges and never safely removed
tags: write, rationale, why, edge-cases
---

## Include the Reason in One Clause

**Impact: HIGH (a rule without a reason is misapplied at the edges and never safely removed)**

When the reason is not obvious from the rule, add it in one clause. The reason lets the next agent judge a case the rule did not foresee, and lets a person delete the rule once the reason is gone.

Keep it to a clause after a semicolon or a short second sentence, not a paragraph. Skip it when the rule explains itself (`Tests live next to the file they test`).

**Incorrect (a bare prohibition):**

```markdown
- Never call `prisma` from a controller.
```

**Correct (the reason tells the agent what to protect):**

```markdown
- Never call `prisma` from a controller; go through the service so tenant scoping is applied.
```
