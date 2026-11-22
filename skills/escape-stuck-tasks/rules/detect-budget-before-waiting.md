---
title: State the Budget Before the Wait
impact: HIGH
impactDescription: without a give-up point decided in advance, every return earns "a little longer"
tags: detect, budget, estimate, waiting
---

## State the Budget Before the Wait

**Impact: HIGH (without a give-up point decided in advance, every return earns "a little longer")**

Whether to keep waiting is a bad decision to make in the middle of a wait: the time already spent argues for spending more. Make it before, in one line, for any call expected to take over 30 seconds and for every wait on something else:

- **What** is being waited for.
- **Expected** duration, and where that number comes from.
- **Give-up point**: the timeout set on the call, or the loop's count.
- **Next move** when it is reached.

Then hold to it:

- A budget is extended only on evidence of progress (`detect-progress-by-evidence`), once, by a stated amount.
- At the give-up point with no evidence, the next call is an inspection, not another wait.
- No evidence to estimate from is itself a finding: start with a short limit and a narrow scope, and size the real run from that.

**Incorrect (no budget; each timeout is answered with a longer one):**

```text
Shell(command="pnpm test:e2e")                     -> timed out after 120s
Shell(command="pnpm test:e2e", timeout="300s")     -> timed out after 300s
Shell(command="pnpm test:e2e", timeout="600s")     -> timed out after 600s
```

Seventeen minutes, and nothing is known that was not known after the first two.

**Correct (one line before, and the next move already chosen):**

```text
E2E suite: CI runs it in about 3 min. Timeout 6 min. If it gets there: read the log tail,
stop it, and run only the spec for the page I changed.
Shell(command="timeout 340 pnpm test:e2e > e2e.log 2>&1; echo \"exit $?\"", timeout="360s")
-> exit 124
Shell(command="tail -n 30 e2e.log")                -> "waiting for http://localhost:4400 ..."
Cause: the suite waits for a server nobody started. Start it in the background, then run one spec.
```
