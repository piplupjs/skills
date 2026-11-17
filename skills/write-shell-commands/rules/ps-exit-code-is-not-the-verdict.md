---
title: Read the Output Before Treating a PowerShell Exit Code as a Failure
impact: MEDIUM
impactDescription: a command that worked is reported as failed, and rerunning it repeats a copy, a kill, or a long build
tags: powershell, exit-code, robocopy, erroraction, retries
---

## Read the Output Before Treating a PowerShell Exit Code as a Failure

**Impact: MEDIUM (a command that worked is reported as failed, and rerunning it repeats a copy, a kill, or a long build)**

A PowerShell command line can come back marked failed while everything it printed is correct. The common causes:

| Cause | Example | What it means |
|-------|---------|---------------|
| A lookup found nothing | `Get-Process -Name Unity -ErrorAction SilentlyContinue` | The error text is hidden, but the statement still counts as failed and many harnesses report exit 1 |
| `robocopy` | exit 1 after a successful copy | 0 to 7 are success (1 = files copied); 8 and above are failures |
| A native program in the middle of a chain | `git log 2>$null` outside a repository, then more statements | `$LASTEXITCODE` keeps 128 while the later statements succeed |
| `2>&1` on a native program in 5.1 | `pnpm build 2>&1` | Each stderr line becomes an error record and the statement is marked failed even on exit 0 |

So the exit code is evidence, not the verdict:

1. **Read the output first.** If the listing, the count, or "copied: 12" is there, the command worked.
2. **Never rerun a command that changes something** (copy, delete, kill, publish, install) because of an exit code alone.
3. **Make a probe that may find nothing unable to fail**: `try { Get-Process -Name Unity -ErrorAction Stop } catch { 'not running' }`.
4. **End with an explicit verdict line** when the code is unusual: `"robocopy exit $LASTEXITCODE (8 or more is a failure)"`.
5. **Do not add `2>&1`** to a native program in 5.1 unless stderr is needed in the pipeline; the harness captures stderr already.

**Incorrect (exit 1 from a probe that found nothing, read as a failure and retried with variations):**

```powershell
Get-NetTCPConnection -LocalPort 3312 -State Listen -ErrorAction SilentlyContinue | Select-Object OwningProcess
Get-Process -Name Cypress -ErrorAction SilentlyContinue | Select-Object Id
```

**Correct (each probe states its own result, nothing is left to the exit code):**

```powershell
try { (Get-NetTCPConnection -LocalPort 3312 -State Listen -ErrorAction Stop).OwningProcess } catch { 'port 3312: free' }
try { (Get-Process -Name Cypress -ErrorAction Stop).Id } catch { 'Cypress: not running' }
```

Reference: [robocopy exit codes](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/robocopy)
