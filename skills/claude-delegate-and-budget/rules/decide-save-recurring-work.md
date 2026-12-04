---
title: Save Recurring Delegations as an Agent or a Scheduled Job
impact: MEDIUM
impactDescription: rewriting the same brief on the session model every time pays for the briefing again and drifts from the version that worked
tags: decide, recurring, schedule, agent-definition, cost
---

## Save Recurring Delegations as an Agent or a Scheduled Job

**Impact: MEDIUM (rewriting the same brief on the session model every time pays for the briefing again and drifts from the version that worked)**

When you are delegating the same kind of task for the third time, or the user says they will want it again, stop writing it from scratch. Offer to save it once, with the cheapest model and effort that have already passed, so later runs start from the brief that worked.

| The task recurs... | Offer |
|--------------------|-------|
| On demand, inside sessions | A saved agent definition with its brief, `model`, `effort`, and tools pinned |
| On a clock (nightly, weekly) | A scheduled job that runs that brief without a session open |
| While this session is open, until a condition holds | A loop in this session, with a stop condition |

- **Offer, do not create**: a saved agent or a schedule changes the user's setup, so it starts as a one-line offer; it spends tokens on a timer, so name roughly how often it runs.
- **Pin what passed**: copy the model, effort, and return shape from the run that succeeded, not the one that failed.
- **Keep the brief narrow**: a saved agent runs without you checking each brief, so scope and stop conditions go in the definition itself.

In Claude Code, see `rules/_claude-code-mapping.md` for where each of these lives.

**Incorrect (third time, same brief, written again on the session model):**

```text
Agent(prompt="Check the dependency updates, run the tests, summarize what broke ...")   # Monday
Agent(prompt="Look at the dependency bumps and run tests, tell me failures ...")        # Wednesday
```

**Correct (offer to save the brief that worked, on the tier that passed):**

```text
"This is the third dependency check this week. Want it saved as a `dep-check` agent
 (Haiku, low effort, returns failing tests only), or run on a schedule every Monday?"
```
