---
title: Report Every Rule You Added
impact: MEDIUM
impactDescription: a silent edit to the instruction file changes future sessions without the user knowing
tags: report, summary, transparency, diff
---

## Report Every Rule You Added

**Impact: MEDIUM (a silent edit to the instruction file changes future sessions without the user knowing)**

AGENTS.md steers every later session, so the user must see each change to it. In the final summary of the task, give one line per rule: the section and the rule's text, or what was changed in an existing rule.

- Leave the edit in the working tree with the rest of the task's changes. Do not commit or push it separately unless asked.
- When nothing qualified, add nothing and say nothing about it.
- When the project had no AGENTS.md and another instruction file was used, say which one.

**Incorrect (the instruction file changed without a word):**

```text
Done. The endpoint is implemented and the tests pass.
```

**Correct (the rule and its section are named):**

```text
Done. The endpoint is implemented and the tests pass.
Added to AGENTS.md, Database: "Never edit an applied migration; add a new one."
```
