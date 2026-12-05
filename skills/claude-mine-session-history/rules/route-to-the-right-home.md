---
title: Route Each Finding to Its Right Home
impact: HIGH
impactDescription: a personal preference in AGENTS.md binds the whole team; a team rule in memory helps one person
tags: route, agents-md, memory, skills, destination
---

## Route Each Finding to Its Right Home

**Impact: HIGH (a personal preference in AGENTS.md binds the whole team; a team rule in memory helps one person)**

Pick the destination by who the finding applies to and what would stop it recurring:

| Finding | Destination | How |
|---------|-------------|-----|
| How this project is done, for everyone | AGENTS.md (or the file CLAUDE.md points to) | `capture-agent-learnings` conventions: right section, one imperative rule, extend before adding |
| How this one user likes to work | Agent memory | One memory per preference, plus its index line |
| How a specific skill should behave | That skill's `SKILL.md` or rule file | Read the skill first; extend, do not duplicate |
| A skill the user keeps wishing for | Report only | Name it as a candidate skill; do not write one unasked |
| A mistake a tool could catch | Lint rule, hook, or script | `route-tool-over-prose` |

When a finding is personal in one session and shared in another, ask the user which it is.

**Incorrect (everything into AGENTS.md):**

```markdown
## Notes
- I prefer terse replies, no recap at the end.
- The release skill forgets to bump the changelog.
```

**Correct (each in its home):**

```text
Memory:  "Prefers terse replies; no recap at the end."
Skill:   skills/release/SKILL.md, Workflow step 4: "Bump CHANGELOG.md before tagging."
```
