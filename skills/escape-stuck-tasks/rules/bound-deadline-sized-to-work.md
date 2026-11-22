---
title: Size the Deadline to the Work, and Put One Inside the Command
impact: HIGH
impactDescription: in one measured setup, half of the commands cut off by a timeout ran on the default limit with none set
tags: bound, timeout, estimate, network, scope
---

## Size the Deadline to the Work, and Put One Inside the Command

**Impact: HIGH (in one measured setup, half of the commands cut off by a timeout ran on the default limit with none set)**

A default timeout fits no particular command. Too short, and a healthy test run is cut off at two minutes; too long, and a dead one costs ten.

1. **Estimate from evidence**: the last run's duration in this session, the CI job's time, the number of test files. Set the call's timeout to about twice that.
2. **Narrow the scope before raising the limit**: one test file, one package (`--filter`), one spec. A run that fits the limit needs no escape.
3. **Put a deadline inside the command, shorter than the tool's.** `timeout 240 pnpm test` under a 300 s tool timeout ends with exit code 124 and the output so far. With no inner deadline, or one longer than the tool's, the harness cuts in first, and may leave the process running. In the measured setup, 6 of 26 inner timeouts were set at or above the tool's own.
4. **Give network calls their own limits**; most have none by default:

| Tool | Limit |
|------|-------|
| `curl` | `--connect-timeout 5 --max-time 20` |
| `ssh`, `scp` | `-o ConnectTimeout=10 -o BatchMode=yes` |
| `git fetch`, `clone`, `push` | `git -c http.lowSpeedLimit=1000 -c http.lowSpeedTime=20 fetch` |
| A test runner | Its per-test timeout flag, so one stuck test fails instead of holding the run |

`timeout` here is the coreutils program found in POSIX shells, including Git Bash. In `cmd` and PowerShell, `timeout` is a different program that only pauses. In PowerShell, start the process and wait with a limit:

```powershell
$p = Start-Process npm.cmd -ArgumentList 'test' -PassThru -NoNewWindow
if (-not $p.WaitForExit(240000)) { taskkill /PID $p.Id /T /F; 'TIMED OUT' }
```

**Incorrect (default limit, whole suite, no inner deadline):**

```text
Shell(command="pnpm test")
```

**Correct (estimated, narrowed, and bounded from inside):**

```text
The suite took 95 s earlier; this change touches one module.
Shell(command="timeout 150 pnpm vitest run src/billing > test.log 2>&1; echo \"exit $?\"", timeout="180s")
```

`exit 124` means the inner deadline fired: read `test.log`, do not rerun as is.
