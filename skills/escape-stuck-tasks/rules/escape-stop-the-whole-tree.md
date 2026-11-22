---
title: Stop the Whole Process Tree, and Only What You Started
impact: HIGH
impactDescription: a surviving child keeps the port and the lock, and causes the next hang
tags: escape, kill, process-tree, ports, locks, windows
---

## Stop the Whole Process Tree, and Only What You Started

**Impact: HIGH (a surviving child keeps the port and the lock, and causes the next hang)**

Stopping the shell that launched a command does not always stop what the command launched. `pnpm` starts `node`, which starts a browser; on Windows especially, the children outlive the parent and keep the port, the file handles, and the lock.

1. **Stop by task ID with the harness's stop tool.**
2. **Verify; a reported stop is not proof.** In one test on Windows, stopping a background `npm start` task ended the shell and left `node server.js` answering on its port. Is the port free? Is the process gone? If not, stop the tree by PID:

| | POSIX shell | Windows |
|-|-------------|---------|
| Who holds the port | `lsof -ti :3000` | `Get-NetTCPConnection -LocalPort 3000 -State Listen \| Select-Object OwningProcess` |
| Stop a tree | `pkill -TERM -P 4242; kill -TERM 4242` | `taskkill /PID 4242 /T /F` (in Git Bash: `taskkill //PID 4242 //T //F`) |

3. **Terminate before forcing.** Send `TERM` and allow a few seconds for cleanup; `KILL` (`-9`, `/F`) only if it is still there. On Windows `/T` without `/F` often does nothing to a console program, so `/F` is the usual second step.
4. **Remove a lock only when its owner is dead.** `.git/index.lock` or a package manager lock with no live process behind it is stale and may be deleted; with a live owner it is someone's work (`detect-not-a-hang`).

Limits:

- **Kill by PID or task ID, never by name.** `pkill node` and `taskkill /IM node.exe /F` also kill the user's editor tooling, their own dev server, and other agents' processes.
- **Only what this session started.** For a process you did not start, report the PID and what holds it, and ask.
- **Not mid-write.** See `escape-never-kill-mid-write` first.

**Incorrect (by name; takes down every Node process on the machine):**

```powershell
taskkill /IM node.exe /F
```

**Correct (find the one holding the port, confirm it is yours, stop its tree):**

```powershell
Get-NetTCPConnection -LocalPort 4400 -State Listen | Select-Object OwningProcess
Get-CimInstance Win32_Process -Filter "ProcessId = 18244" | Select-Object ProcessId, CommandLine
taskkill /PID 18244 /T /F
```

```text
OwningProcess : 18244
CommandLine   : node ... serve e2e --port 4400      <- the server this session started
SUCCESS: The process with PID 18244 (child process of PID 9120) has been terminated.
```
