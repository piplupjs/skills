---
title: Give Every Wait Loop a Counter, a Failure State, and a Verdict
impact: HIGH
impactDescription: in one measured setup, 137 of 503 poll loops had no bound, and 106 loop calls ran past two minutes
tags: bound, polling, loops, sleep, ci
---

## Give Every Wait Loop a Counter, a Failure State, and a Verdict

**Impact: HIGH (in one measured setup, 137 of 503 poll loops had no bound, and 106 loop calls ran past two minutes)**

`until <condition>; do sleep 60; done` ends only if the condition comes true. A deploy that failed, a file that will never be written, and a process that already died all keep it spinning until the harness cuts it off.

Every loop that waits on something else has:

1. **A counter.** `for i in $(seq 1 30)`, never `until` or `while true`. Iterations times sleep stays under the call's timeout.
2. **A failure state.** Leave the loop on `failed`, `cancelled`, or `error` as well as on success; a failed run never becomes `completed`.
3. **A verdict.** The last line printed says which way it ended: done, failed, or gave up. A loop that ends silently reads as success.
4. **A short sleep.** 5 to 15 seconds. `sleep 60` wastes up to a minute after the thing is ready.

Before writing a loop at all:

- If the harness reports when a background task ends, do other work and wait for that report.
- If it has a watch tool, use it instead of polling.
- A bare `sleep 120` is a guess, not a wait.

**Incorrect (no counter, no failure state; spins for as long as the run is not `completed`):**

```bash
until gh run view "$RUN" --json status -q .status | grep -q completed; do sleep 60; done
```

**Correct (at most 5 minutes; ends on any terminal state and says which):**

```bash
for i in $(seq 1 30); do
  state=$(gh run view "$RUN" --json status,conclusion -q '.status + ":" + .conclusion')
  case "$state" in completed:*) break ;; esac
  sleep 10
done
echo "after $i checks: $state"
```

```powershell
foreach ($i in 1..30) {
  $status = gh run view $RUN --json status -q .status
  if ($status -eq 'completed') { break }
  Start-Sleep -Seconds 10
}
"after $i checks: $status, $(gh run view $RUN --json conclusion -q .conclusion)"
```

`after 30 checks: in_progress:` is a give-up: say so, and decide the next move from the budget (`detect-budget-before-waiting`), not by starting the loop again.
