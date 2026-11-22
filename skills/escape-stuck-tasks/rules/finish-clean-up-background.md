---
title: Stop Every Background Task You Started
impact: MEDIUM
impactDescription: an orphaned server holds its port and lock, and is the cause of the next session's hang
tags: finish, cleanup, background, ports, orphans
---

## Stop Every Background Task You Started

**Impact: MEDIUM (an orphaned server holds its port and lock, and is the cause of the next session's hang)**

A command that was moved to the background at its timeout is still running. So is the dev server started for one check, and the watcher from an hour ago. Nothing stops them when the task is reported done; in an interactive session they may have no time limit at all. The next run then meets `EADDRINUSE`, a held lock, or a machine out of memory.

Before reporting a task done:

1. **List what this session started**: every background task ID, and every command a timeout moved to the background.
2. **Stop each one** that the user did not ask to keep, by ID (`escape-stop-the-whole-tree`).
3. **Check what they held**: the port is free, no lock file is left, no temp server is answering.
4. **Name what is left running**, with how to stop it: "The dev server is still up on port 5173 (task b4), as you asked."

Also clean up during the task, not only at the end: a command the harness moved to the background is either waited for on purpose or stopped at once. It is never just left behind while the same command is started again.

**Incorrect (timed out, forgotten, started again; two servers now fight for the port):**

```text
Shell(command="pnpm start")     -> moved to the background (task b2)
Shell(command="pnpm start", background=true)   -> task b3: EADDRINUSE :::3000
"Done. The feature works."
```

**Correct (the moved task is dealt with, and everything is stopped before the report):**

```text
Shell(command="pnpm start")     -> moved to the background (task b2)
b2 is the server and it is up; use it instead of starting another.
... the check that needed it ...
Stop(task="b2")
Shell(command="curl -s -o /dev/null --max-time 3 http://localhost:3000/ && echo STILL-UP || echo port-free")
-> port-free
"Done. Nothing is left running."
```
