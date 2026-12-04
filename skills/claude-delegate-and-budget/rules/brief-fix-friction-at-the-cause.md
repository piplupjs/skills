---
title: After Friction, Offer to Fix the Cause
impact: HIGH
impactDescription: a workaround is paid again on every later run; a fixed environment lets the next run succeed on a cheaper tier
tags: brief, friction, retro, environment, cost, workaround
---

## After Friction, Offer to Fix the Cause

**Impact: HIGH (a workaround is paid again on every later run; a fixed environment lets the next run succeed on a cheaper tier)**

A delegated run that needed a retry, a workaround, or a step it could not take tells you something about the environment, not only about that run. Escalating the brief, effort, or tier (`model-cost-per-completed-task`) gets this task done; fixing the cause makes every later run cheaper.

1. **Relay first**: give the user the outcome, then deal with the friction.
2. **Ask what would have made it easier**: read the agent's report (or its transcript, if the harness keeps one) for the retry, the workaround, the blocked step.
3. **Name the environment change**, from the kinds that pay off most:

| Friction | Change to offer |
|----------|-----------------|
| The agent guessed at a convention, or worked around a broken one | Fix the convention, or write it down where agents read it |
| It could not see what happened at runtime | A data source: logs, a test database, a browser it can drive |
| It made a mistake a tool could have caught | A constrained interface: a narrow script, a lint rule, a type |
| It rediscovered the same facts as last time | A pointer file or memory entry the next brief can cite |

4. **Offer, then delegate on a yes**: every change to the project or your own setup starts as a one-line offer to the user. A lesson worth keeping in the instruction file goes through `capture-agent-learnings`, if installed.
5. **Sample the clean runs too**: about one delegated run in five gets this review, failures first, so slow drift is caught before it fails.

**Incorrect (retry the same way and move on):**

```text
Sonnet agent: "Tests needed DATABASE_URL; guessed a local Postgres URL, 2 retries."
-> you: "Done, tests pass." (the next agent will guess again)
```

**Correct (relay, then offer the fix):**

```text
"Done: the fix is in and the tests pass. The agent had to guess DATABASE_URL and retried twice.
 Want me to add a .env.test with the test database URL and a line in AGENTS.md pointing to it?"
-> on yes: Agent(model="haiku", effort="low", prompt="Add .env.test ... and one AGENTS.md line ...")
```
