---
title: Forbid the Shortcut This Role Is Tempted to Take
impact: HIGH
impactDescription: each role has an easy way to look done without doing the job; unnamed, it gets taken
tags: contract, boundaries, do-not, shortcuts
---

## Forbid the Shortcut This Role Is Tempted to Take

**Impact: HIGH (each role has an easy way to look done without doing the job; unnamed, it gets taken)**

A Do NOT list is not a list of everything bad. It names the specific shortcut that makes this role look finished, plus actions that belong to another role. Each line must be checkable from the output.

| Role | Tempting shortcut to forbid |
|------|-----------------------------|
| Reviewer | Fixing the code instead of reporting; style nits padding the list |
| Test author | Editing the code under test; asserts that pass whatever the code does |
| Implementer | Widening scope; committing; skipping or loosening a failing test |
| Verifier | Fixing a failure and reporting pass |
| Planner | Writing the code |

Where the harness can enforce a line (tools, permission rules), enforce it there too (`contract-least-privilege-tools`).

**Incorrect (vague):**

```markdown
Do NOT: make mistakes or do anything unsafe.
```

**Correct (the role's own shortcut, checkable):**

```markdown
Do NOT: edit any file outside tests/; write a test that still passes when the new function returns null.
```
