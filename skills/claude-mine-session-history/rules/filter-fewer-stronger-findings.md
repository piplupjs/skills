---
title: Present Fewer, Stronger Findings
impact: HIGH
impactDescription: a long list of weak findings gets skimmed and the strong ones are lost
tags: filter, signal, noise, prioritization
---

## Present Fewer, Stronger Findings

**Impact: HIGH (a long list of weak findings gets skimmed and the strong ones are lost)**

Most sessions have little signal: routine tasks, quick questions, knowledge already captured. Discard aggressively. Rank what survives by impact: would missing it cost wasted effort again next month?

- 3 strong findings beat 10 that include noise.
- Prefer reduction: a finding that is a special case of an existing rule extends that rule rather than adding one.
- Say how many candidates were dropped and why, in one line, so the user can ask for them.
- Zero findings is a valid result. Never pad the table.

**Incorrect (everything the workers found):**

```text
14 findings, 9 of them seen once, 3 already in AGENTS.md, 2 general advice
("write tests", "keep functions small").
```

**Correct (the strong ones, with the cut stated):**

```text
3 findings (pnpm only, stale test command, wished-for release skill).
Dropped: 11 (8 one-offs, 3 already captured).
```
