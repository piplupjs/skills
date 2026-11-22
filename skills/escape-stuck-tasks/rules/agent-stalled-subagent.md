---
title: Check, Ask, Stop, Then Go Narrower
impact: MEDIUM
impactDescription: a parent waiting on a silent subagent is stuck one level up, and nothing reports it
tags: agent, subagents, stalled, resume, takeover
---

## Check, Ask, Stop, Then Go Narrower

**Impact: MEDIUM (a parent waiting on a silent subagent is stuck one level up, and nothing reports it)**

A subagent past its budget is handled like any other hang: evidence first, then a fixed ladder.

1. **Not due yet: do other work.** The harness reports when a background agent ends. Do not poll it with `sleep`, and do not start the same work yourself.
2. **Past the budget: look for progress.** Files it was to change, the size of its output file, a branch it was to push. Read sizes and timestamps, not the transcript, which would fill your context.
3. **Ask once for what it has.** If the harness can message a running agent: "Stop where you are and report what you have found, ruled out, and not checked." A looping agent often answers this.
4. **Stop it.** With the harness's stop tool, by ID. Its partial work may be recoverable; check before discarding it.
5. **Go narrower, not again.** Take the work inline, or write a new brief that is smaller and includes what the first run established. The same brief sent twice stalls twice.

A second stall on the same piece of work closes the route (`escape-two-strikes-then-reroute`): do it inline, or report it.

Never fill the gap: a result the subagent did not return is unknown, not "probably fine".

**Incorrect (waiting by sleeping, then the identical brief again):**

```text
Shell(command="sleep 300")
Shell(command="sleep 300")
Stop(agent="audit")
Agent(prompt="<the same brief>")
```

**Correct (evidence, one question, stop, then a narrower brief built on what came back):**

```text
Launched 25 min ago, expected back in 10. Its output file has not grown in two readings 30 s apart.
Message(to="audit", "Stop where you are. Report what you found, ruled out, and did not check.")
-> "Checked src/payments/*.ts (12 files): 2 unhandled rejections, in refund.ts:88 and webhook.ts:41.
    Did not reach src/payments/providers/. I was retrying a test run that never exits."
Stop(agent="audit")
Verify the two pointers inline; then
Agent(prompt="Audit src/payments/providers/ only (9 files) for unhandled promise rejections.
Read-only; run no tests. Stop after 15 tool calls. Return file:line pointers and what you skipped.")
```
