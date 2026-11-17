---
title: One Syntax per Command, in the Shell That Is Native to the Job
impact: HIGH
impactDescription: mixed commands fail on the borrowed fragment and nested shells add a layer of quoting
tags: detect, mixed-syntax, nesting, powershell, bash
---

## One Syntax per Command, in the Shell That Is Native to the Job

**Impact: HIGH (mixed commands fail on the borrowed fragment and nested shells add a layer of quoting)**

A command that starts in one shell's idiom and borrows from another fails on the borrowed part. The fragments that leak most:

| Leak | In | Write instead |
|------|----|---------------|
| `2>/dev/null` | PowerShell | `2>$null` |
| `\| grep`, `\| head`, `\| tail` | PowerShell | `\| Select-String`, `\| Select-Object -First n` / `-Last n` |
| `gzip`, `sed`, `awk` in a PowerShell pipeline | PowerShell | Run the pipeline in the POSIX shell |
| `cd C:\Users\me\app` | Git Bash | `cd "C:/Users/me/app"` |
| `$env:NAME` | Git Bash | `$NAME` |
| `powershell -Command "..."` with quotes inside | Git Bash | The PowerShell tool, or a `.ps1` file run with `powershell -File` |
| `cmd /c "..."` with variables inside | PowerShell | The PowerShell cmdlet for the job |

When the harness offers both shells, choose per command by what is native, then stay in that syntax:

- **POSIX shell**: text pipelines (`grep`, `sed`, `sort`, `wc`), `git`, package managers, anything copied from Unix documentation.
- **PowerShell**: Windows processes, ports, services, the registry, `.ps1` scripts, programs under `C:\Program Files`.

Never start one shell from inside the other to borrow a command. Each nesting level adds a round of quote and `$` processing, and the inner command is the part that breaks.

**Incorrect (Unix fragments inside a PowerShell loop):**

```powershell
Get-ChildItem dist -File | ForEach-Object {
  $gz = (gzip -c $_.FullName 2>/dev/null | Measure-Object -Sum Length).Sum
  "$($_.Name) $gz"
} | head -20
```

**Correct (the whole job in the shell where every part exists):**

```bash
for f in dist/*; do printf '%s %s\n' "$f" "$(gzip -c "$f" | wc -c)"; done | head -20
```

**Incorrect (PowerShell nested in bash, three quoting levels):**

```bash
powershell -NoProfile -Command "Get-Process | Where-Object { \$_.Name -eq \"node\" } | Select-Object Id"
```

**Correct (sent to the PowerShell tool as it is):**

```powershell
Get-Process -Name node | Select-Object Id
```
