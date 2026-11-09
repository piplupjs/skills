---
title: Put the Rule in the Section It Belongs To
impact: HIGH
impactDescription: a rule filed by date instead of topic is missed by the agent working on that topic
tags: place, sections, headings, structure
---

## Put the Rule in the Section It Belongs To

**Impact: HIGH (a rule filed by date instead of topic is missed by the agent working on that topic)**

Read the file's headings first. Put the rule under the section whose topic it belongs to, next to the rules it relates to. An agent working on the database reads the Database section; it does not scan the end of the file for leftovers.

Add a new section only when no existing one fits, and name it by topic (`## Testing`, `## Deployment`). Never create or append to a `## Learnings`, `## Notes`, or `## Misc` section: it groups rules by when they were written, grows without order, and stops being read.

**Incorrect (a dumping-ground section at the end):**

```markdown
## Database
- Migrations live in `db/migrations`.

## Learnings
- Never edit an applied migration; add a new one.
```

**Correct (next to the related rule):**

```markdown
## Database
- Migrations live in `db/migrations`.
- Never edit an applied migration; add a new one. Applied files are checksummed in production.
```
