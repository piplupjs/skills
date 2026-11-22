---
title: Background What Never Returns, Then Check Readiness With a Deadline
impact: CRITICAL
impactDescription: a server in the foreground blocks until the timeout, and everything chained after it never runs
tags: bound, background, servers, watchers, readiness
---

## Background What Never Returns, Then Check Readiness With a Deadline

**Impact: CRITICAL (a server in the foreground blocks until the timeout, and everything chained after it never runs)**

A dev server, a watcher, `tail -f`, `docker compose up`, and a tunnel do not finish; they are stopped. Run in the foreground, each one holds the call until the harness gives up, and the command you chained after it never starts.

1. **Start it with the harness's background option** and keep the task ID. Without such an option, detach it with its output in a file: `nohup pnpm start > server.log 2>&1 &`. A bare `cmd &` still holds the call open, because the child keeps the call's output pipe.
2. **Check readiness with a deadline**, not with `sleep 10` and a guess. Either a request that retries a fixed number of times, or a counted loop over the log (`bound-every-wait-loop`).
3. **If it is not ready at the deadline**, read the log tail; do not wait again (`escape-inspect-before-kill`).
4. **Stop it by task ID** when the work that needed it is done (`finish-clean-up-background`).

Prefer a one-shot form when one exists: `vitest run`, `jest --ci --watchAll=false`, `tsc --noEmit` without `--watch`, `docker compose up -d`, `docker compose logs --tail 50` without `-f`.

**Incorrect (the server holds the call; the request after it never runs):**

```bash
pnpm dev && curl http://localhost:5173/
```

**Incorrect (backgrounded, then a guess):**

```bash
pnpm dev & sleep 10; curl http://localhost:5173/
```

**Correct (background, a readiness check that gives up after about 20 seconds, then stop):**

```text
Shell(command="pnpm dev", background=true)                       -> task b1
Shell(command="curl -sf -o /dev/null --retry 20 --retry-delay 1 --retry-connrefused --max-time 5 http://localhost:5173/ && echo ready || echo NOT-READY")
... the work that needs the server ...
Stop(task="b1")
```

On `NOT-READY`, the next call reads the last lines of the task's output; the cause is usually there (a port in use, a missing env var, a compile error).
