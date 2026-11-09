---
title: Offer Once to Anchor the Habit in AGENTS.md
impact: MEDIUM
impactDescription: without a standing rule, capture happens only when the skill's description happens to trigger
tags: report, anchor, setup, standing-rule
---

## Offer Once to Anchor the Habit in AGENTS.md

**Impact: MEDIUM (without a standing rule, capture happens only when the skill's description happens to trigger)**

A skill is loaded when its description matches the task; AGENTS.md is loaded in every session. Installing the skill does not touch the project's instruction file, so the habit is only reliable once a standing rule is written there.

At the end of a task, search the source-of-truth file (`place-source-of-truth-file`) for `Capture learnings` or `capture-agent-learnings`.

- **Found**: do nothing.
- **Not found**: ask the user once, showing the exact line and the section it would go in (`place-existing-section`; a workflow or conventions section, not the end of the file). Add it only on a yes, then report it like any other rule.
- **Declined**: do not ask again in this session. If you have persistent memory, record the decline so later sessions do not ask either.
- **Nobody to answer**: leave the file unchanged and put the offer in the report.
- **No instruction file**: the same question covers creating `AGENTS.md` with this line.

Use the name of the file you are writing to in the line if it is not `AGENTS.md`.

```markdown
- **Capture learnings**: before reporting a task done, use the `capture-agent-learnings` skill to add any best practice you identified, followed or created as a new rule in AGENTS.md under the relevant section.
```

**Incorrect (a standing rule for the whole team, added silently):**

```text
First task in the project. AGENTS.md has no capture-learnings rule.
The agent adds the line and does not mention it.
```

**Correct (one question, with the wording and the place):**

```text
Agent: "AGENTS.md has no rule telling agents to capture learnings, so it
only happens when this skill triggers. Add this line under Workflow?
- **Capture learnings**: before reporting a task done, use the
  `capture-agent-learnings` skill to add any best practice ..."
User: "yes"
The agent adds the line and names it in the summary.
```
