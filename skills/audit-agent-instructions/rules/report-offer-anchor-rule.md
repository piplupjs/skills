---
title: Offer Once to Anchor the Audit in AGENTS.md
impact: MEDIUM
impactDescription: without a standing rule, audits happen only when someone remembers to ask for one
tags: report, anchor, setup, standing-rule
---

## Offer Once to Anchor the Audit in AGENTS.md

**Impact: MEDIUM (without a standing rule, audits happen only when someone remembers to ask for one)**

A skill is loaded when its description matches the task; AGENTS.md is loaded in every session. Installing the skill does not touch the project's instruction file, so the habit is only reliable once a standing rule is written there.

At the end of an audit, search the source-of-truth file for `Audit instructions` or `audit-agent-instructions`.

- **Found**: do nothing.
- **Not found**: ask the user once, showing the exact line and the section it would go in (a workflow or conventions section, next to a "Capture learnings" line if there is one). Add it only on a yes.
- **Declined**: do not ask again in this session. If you have persistent memory, record the decline.
- **Nobody to answer**: leave the file unchanged and put the offer in the report.

Use the name of the file you are writing to in the line if it is not `AGENTS.md`.

```markdown
- **Audit instructions**: when AGENTS.md or agent memory has grown by several rules since the last audit, or a rule turned out wrong, use the `audit-agent-instructions` skill to prune stale, duplicate and tool-enforceable rules.
```

**Incorrect (a standing rule added silently during the audit):**

```text
The audit finishes. The agent appends the "Audit instructions" line to
AGENTS.md and does not mention it.
```

**Correct (one question, with the wording and the place):**

```text
Agent: "AGENTS.md has no rule that triggers these audits. Add this line
under Workflow, after "Capture learnings"?
- **Audit instructions**: when AGENTS.md or agent memory has grown ..."
User: "yes"
The agent adds the line and names it in the report.
```
