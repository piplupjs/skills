---
title: Read the OS, the Shell, and the Tool Mapping Before the First Command
impact: HIGH
impactDescription: the shell is known before any command runs; finding it through a failed command wastes a round trip every session
tags: detect, shell, windows, powershell, git-bash, user-facing
---

## Read the OS, the Shell, and the Tool Mapping Before the First Command

**Impact: HIGH (the shell is known before any command runs; finding it through a failed command wastes a round trip every session)**

Training data is mostly Linux and macOS, so the first command that comes to mind is a POSIX one. Whether that is right depends on three facts, all available before the first command:

1. **The OS**: stated in the environment description, or visible in the working directory (`C:\Users\...` is Windows).
2. **The shell behind each tool**: a harness can offer more than one. In Claude Code on Windows the `Bash` tool runs Git Bash (POSIX syntax, Linux commands work) and the `PowerShell` tool runs PowerShell. The tool name decides the syntax, not the OS.
3. **The PowerShell edition**: Windows PowerShell 5.1 has no `&&`, `||`, or ternary; PowerShell 7 has them.

If the environment does not say, spend one probe instead of a guess:

```bash
uname -s; echo "$SHELL"
```

```powershell
$PSVersionTable.PSVersion.ToString()
```

Reading or searching a file needs no shell at all: use the read and search tools, which work the same on every OS.

**Commands for the user to run** follow the user's shell, not the agent's tool. A Windows user pasting into their own terminal is usually in PowerShell even when the agent works in Git Bash. Tag the fence with the shell (`powershell`, `bash`), and when the text is for everyone (a README), give both forms or a form that is the same in both (`npm run build`, `git status`).

**Incorrect (POSIX reflex sent to the PowerShell tool on Windows):**

```powershell
ls -la && cat package.json | head -20
```

```text
The token '&&' is not a valid statement separator in this version.
```

**Correct (environment says: Windows, PowerShell 5.1, a POSIX tool also available):**

```text
Read(file_path="package.json", limit=20)
```

```bash
ls -la
```

**Correct (the same harness has only PowerShell):**

```powershell
Get-ChildItem -Force; Get-Content package.json -TotalCount 20
```
