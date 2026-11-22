---
title: Tell Slow From Stuck by Evidence, Not Elapsed Time
impact: HIGH
impactDescription: killing a healthy long run and waiting on a dead one cost the same minutes, in opposite directions
tags: detect, progress, logs, processes, ports
---

## Tell Slow From Stuck by Evidence, Not Elapsed Time

**Impact: HIGH (killing a healthy long run and waiting on a dead one cost the same minutes, in opposite directions)**

Time passed says nothing by itself: a cold install is slow and fine, a watcher is quick and never ends. Take two readings a little apart and compare them.

| Evidence | Progressing | Stalled |
|----------|-------------|---------|
| Output file | Size or last line changed between readings | Same size, same last line |
| The process | Alive, CPU time rising | Alive at zero CPU, or gone |
| The port | Accepting connections | Refused, or held by another process |
| Files it writes | `dist/`, cache, or download size growing | No change |
| Remote state | Status moved (`queued` to `in_progress`) | Same status, same step |

```bash
wc -c < run.log; tail -n 3 run.log
ps -o pid,etime,time,args -p 4242
```

```powershell
Get-Item run.log | Select-Object Length, LastWriteTime; Get-Content run.log -Tail 3
Get-Process -Id 4242 | Select-Object Id, CPU, StartTime
```

Then:

- **Two flat readings mean stalled.** Go to `escape-inspect-before-kill`.
- **Progress means slow.** Let it run to its budget; extend once if the evidence supports it.
- **Silence is not evidence when output is buffered.** A command piped through `tail`, or a program that buffers when not on a terminal, prints nothing until it ends. Check the process, not the output.
- **A finished watcher looks stuck.** `Watching for file changes` or `ready in 412 ms` as the last line means the work is done and the process is idle (`detect-not-a-hang`).

**Incorrect (judged by the clock; a healthy install is killed at 90 seconds and restarted from zero):**

```text
pnpm install has been running for 90 s. That is too long; stopping it and trying again.
```

**Correct (two readings, then a decision):**

```text
install.log: 18 KB, last line "Progress: resolved 412, downloaded 120".
20 s later: 31 KB, "resolved 640, downloaded 388". Progressing; leave it to its 5 min budget.
```
