---
title: No Unix Commands or POSIX Operators in PowerShell
impact: MEDIUM
impactDescription: the command fails on its first token or its last pipe stage, after the earlier stages have already run
tags: powershell, unix, grep, head, tail, operators, aliases
---

## No Unix Commands or POSIX Operators in PowerShell

**Impact: MEDIUM (the command fails on its first token or its last pipe stage, after the earlier stages have already run)**

Three groups of POSIX habits fail in PowerShell, each with its own error:

| Habit | Examples | Error |
|-------|----------|-------|
| Commands that do not exist | `grep`, `head`, `tail`, `sed`, `awk`, `wc`, `which`, `touch`, `gzip` | `The term 'grep' is not recognized as the name of a cmdlet` |
| Aliases that take PowerShell parameters | `ls -la`, `rm -rf`, `cp -r`, `curl -s` (5.1) | `A parameter cannot be found that matches parameter name 'la'` |
| Operators | `&&`, `\|\|` (5.1 only), `2>/dev/null`, `export X=1`, `X=1 cmd`, `<<EOF` | `The token '&&' is not a valid statement separator`; `Could not find a part of the path 'C:\dev\null'` |

The failure is expensive when the Unix part is the last pipe stage: `pnpm test 2>&1 | tail -30` runs the whole test suite, then fails on `tail`, and the output is lost.

Choose in this order:

1. **The POSIX shell**, if the harness has one, for anything that is a Unix pipeline. No translation, no risk.
2. **The PowerShell equivalent** from `rules/_powershell-equivalents.md`.
3. **The read and search tools** for looking at files, instead of `cat`, `head`, or `grep` in any shell.

**Incorrect (a test run thrown away by the last pipe stage):**

```powershell
cd C:\Users\me\app ; pnpm test src/data.test.ts 2>&1 | tail -30
```

```text
tail : The term 'tail' is not recognized as the name of a cmdlet, function, script file, or operable program.
```

**Correct (PowerShell forms throughout):**

```powershell
Set-Location C:\Users\me\app; pnpm test src/data.test.ts | Select-Object -Last 30
```

**Correct (the same harness has a POSIX shell; the Unix form runs as written):**

```bash
cd "C:/Users/me/app" && pnpm test src/data.test.ts 2>&1 | tail -30
```
