---
title: Run the Slow Step Alone in Its Call
impact: CRITICAL
impactDescription: in one measured setup, 237 of 246 commands cut off by a timeout were chains of several commands
tags: bound, chains, timeout, output
---

## Run the Slow Step Alone in Its Call

**Impact: CRITICAL (in one measured setup, 237 of 246 commands cut off by a timeout were chains of several commands)**

A chain (`a && b && c`, `a; b; c`) shares one deadline and one result. When its slow link hangs:

- The quick links' output is lost with it, or buried in a background log.
- You cannot tell which link hung.
- Running it again repeats the side effects of the links that already succeeded.
- A `cd` inside it may not carry over to the next call.

Quick steps may be chained with each other. The slow step gets its own call, its own timeout, and nothing after it that you need.

Two more habits hide a hang:

- **`| tail -n 5` shows nothing until the command ends.** For a slow step, send output to a file (`> run.log 2>&1`) and read the file; it can be read while the command runs and after it is stopped.
- **`cmd1; slow; cmd2`** makes `cmd2` look skipped when `slow` is cut off. Run `cmd2` in the next call.

**Incorrect (three quick steps and a slow one under one deadline):**

```bash
git status --short && grep -rn "retries" src/config.ts && npx tsc --noEmit && pnpm test:e2e 2>&1 | tail -5
```

```text
Command did not complete within its 120s timeout and was moved to the background
```

Nothing came back: not the status, not the grep, not the type errors, and no hint which step is still running.

**Correct (quick steps together, each slow step on its own):**

```text
Shell(command="git status --short && grep -rn \"retries\" src/config.ts")
Shell(command="npx tsc --noEmit", timeout="180s")
Shell(command="pnpm test:e2e > e2e.log 2>&1; echo \"exit $?\"", timeout="480s")
Shell(command="tail -n 30 e2e.log")
```
