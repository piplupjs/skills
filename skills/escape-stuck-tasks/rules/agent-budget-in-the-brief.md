---
title: Put a Stop Rule in Every Subagent Brief
impact: MEDIUM
impactDescription: a subagent has no deadline of its own; an open-ended brief runs until something else stops it
tags: agent, subagents, brief, budget, partial-results
---

## Put a Stop Rule in Every Subagent Brief

**Impact: MEDIUM (a subagent has no deadline of its own; an open-ended brief runs until something else stops it)**

A subagent cannot be given a wall-clock timeout in most harnesses, and it cannot see how long you have been waiting. What bounds it is what the brief says. Every brief carries:

- **A scope cap**: which directories, how many files, which commands it may run.
- **A stop rule**: "if you have not found it after 15 tool calls, stop."
- **Partial results at the limit**: "return what you have, what you ruled out, and what you did not check." A subagent told only to succeed keeps going; one told how to stop reports.
- **The same bounds on its own commands**: no server in the foreground, no unbounded loop, the slow step alone. If the skill is installed, name it.
- **A turn cap where the harness has one**, so the limit holds even if the brief is ignored.

On your side, note when it was launched and when you expect it back (`detect-budget-before-waiting`), so that "no report yet" can be judged against something.

**Incorrect (no scope, no stop rule, no shape for a partial answer):**

```text
Agent(prompt="Find out why the checkout e2e test is flaky and fix it.")
```

**Correct (bounded, and told how to stop):**

```text
Agent(prompt="Find why tests/e2e/checkout.spec.ts fails about one run in five.
Scope: tests/e2e/ and src/features/checkout/ only; read-only, do not edit.
You may run the spec at most 5 times, one run per call, each with a 120 s timeout;
start no dev server in the foreground.
Stop after 20 tool calls or when you have a cause with evidence, whichever is first.
Return, in under 200 words: the cause or your best two candidates, file:line for each,
what you ruled out, and what you did not get to.")
```

Expected back in about 10 minutes; past 20 with no report, `agent-stalled-subagent` applies.
