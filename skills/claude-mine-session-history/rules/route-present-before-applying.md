---
title: Present a Table, Apply Only What Is Approved
impact: HIGH
impactDescription: silent edits to shared rules and memory surprise the user and the team
tags: route, approval, table, report
---

## Present a Table, Apply Only What Is Approved

**Impact: HIGH (silent edits to shared rules and memory surprise the user and the team)**

Mining old sessions is the agent's reading of the user's intent, at a distance. Show the findings before writing anything, in one table:

| Finding | Evidence | Destination and action |
|---------|----------|------------------------|
| The rule, in one line | Session count and short quotes | File and section, and add / extend / replace / remove |

Be honest about strength: mark one-offs that survived only as rule fixes. Then ask which to apply. Apply only the approved rows, each by the conventions of its destination (`route-to-the-right-home`), and report what was written where. When nobody is there to answer, apply nothing and leave the table in the report.

**Incorrect (applied, then reported):**

```text
Added 4 rules to AGENTS.md and 2 memories based on past sessions.
```

**Correct (proposed, then applied on a yes):**

```text
Agent: 3 findings from 46 sessions (table). Apply which?
User:  1 and 3, skip 2.
Agent: Added "Packages: pnpm only" to AGENTS.md, Commands; added skill
       request to the backlog. Deleted the extraction dir.
```
