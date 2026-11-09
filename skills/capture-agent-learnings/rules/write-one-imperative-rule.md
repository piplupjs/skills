---
title: Write One Imperative, Specific Bullet
impact: HIGH
impactDescription: a story or a vague wish cannot be followed or checked
tags: write, wording, imperative, specific
---

## Write One Imperative, Specific Bullet

**Impact: HIGH (a story or a vague wish cannot be followed or checked)**

One learning is one bullet. Write it so an agent with no memory of this session can follow it and a reviewer can check it:

- **Imperative**: say what to do or not do ("use", "never", "run"), not what was noticed.
- **Specific**: name the real file, function, command, or folder.
- **Short**: one or two lines. Leave out how the learning came about.
- **Firm**: no "try to", "where possible", or "probably". If the rule has an exception, state the exception.

**Incorrect (a story with a hedge):**

```markdown
- While working on the orders endpoint we noticed pagination was done inconsistently, so going forward it would probably be better to try to use the shared helper where possible.
```

**Correct (what to do, with the real names):**

```markdown
- **Pagination**: list endpoints use `paginate()` from `lib/pagination.ts`; do not hand-roll `skip`/`take`.
```
