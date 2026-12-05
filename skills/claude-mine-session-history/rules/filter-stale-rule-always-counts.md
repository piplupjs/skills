---
title: A Rule the User Contradicted Counts Even Once
impact: CRITICAL
impactDescription: a wrong rule misleads every future session until someone notices
tags: filter, stale, contradiction, accuracy
---

## A Rule the User Contradicted Counts Even Once

**Impact: CRITICAL (a wrong rule misleads every future session until someone notices)**

Compare each candidate against the full instruction files and memory, not just the snapshot list. If a session shows the user overriding an existing rule, or the rule leading the agent into a failure, surface it regardless of frequency: fixing a wrong rule is worth more than adding a new one.

- Quote the rule and the user's words side by side.
- Propose the edit or removal, never a second rule next to the old one.
- If the newest session contradicts an older one, the newer wins; say so in the evidence column.

**Incorrect (dropped as a one-off):**

```text
AGENTS.md says "Run tests with npm test". In one session the user said
"we moved to vitest, it's pnpm vitest now". Only 1 session: dropped.
```

**Correct (surfaced as a fix):**

```text
| Test command is stale | 1 session: "we moved to vitest, it's pnpm vitest now"
  vs AGENTS.md "Run tests with npm test" | AGENTS.md, Commands: replace the rule |
```
