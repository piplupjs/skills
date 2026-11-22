---
title: Read What It Is Waiting For Before Stopping It
impact: HIGH
impactDescription: the last lines of output name the cause; killing first destroys them and the hang is repeated
tags: escape, inspect, logs, diagnosis
---

## Read What It Is Waiting For Before Stopping It

**Impact: HIGH (the last lines of output name the cause; killing first destroys them and the hang is repeated)**

A hung process is the best evidence of why it hung. Before stopping it, read the last 30 lines of its output and check that it is alive. One call, a few seconds, and the next attempt is aimed at a cause instead of at a guess.

| The tail shows | Cause |
|----------------|-------|
| A question, `(y/n)`, `Password:`, `Ok to proceed?`, an editor screen, `(END)` or `:` alone | Prompt, editor, or pager |
| `Watching for file changes`, `ready in`, `Local: http://`, `Listening on` | A never-returning process run in the foreground |
| `waiting for http://...`, `ECONNREFUSED` repeated | It waits for a server nobody started |
| Stops after `Connecting`, `Resolving`, `Downloading`, `fetch` | Network |
| `waiting for lock`, `index.lock`, `Another process is running` | Lock |
| `EADDRINUSE`, `port is already in use` | A leftover process from an earlier run |
| Lines still arriving | Slow, not stuck |
| Nothing at all | Buffered output, or a deadlock: check the process's CPU |

Write the cause down in one line before the next call. If the tail fits no row, say "unknown" and treat it as one (`escape-change-the-form`); do not pick the row that would be most convenient.

**Incorrect (stopped unread, then run again the same way):**

```text
Stop(task="b7")
Shell(command="pnpm test:e2e", timeout="600s")
```

**Correct (tail first, cause in one line, then stop):**

```text
Shell(command="tail -n 30 e2e.log")
-> [WebServer] Error: listen EADDRINUSE: address already in use :::4400
Cause: leftover process on port 4400 from the earlier run; the suite is waiting on a server that cannot start.
Stop(task="b7")
```

The next step is to free the port (`escape-stop-the-whole-tree`), not to run the suite again.
