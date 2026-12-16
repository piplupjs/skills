# PowerShell Equivalents

Unix forms and what to type in PowerShell instead. This is a lookup table, not a rule. When the harness also has a POSIX shell, send the Unix form there instead of translating it (`detect-one-syntax-per-command`).

## Syntax

| Unix | PowerShell |
|------|------------|
| `a && b` | `a; if ($?) { b }` (5.1); `a && b` works in 7+ |
| `a \|\| b` | `a; if (-not $?) { b }` (5.1); `a \|\| b` works in 7+ |
| `cmd 2>/dev/null` | `cmd 2>$null` |
| `cmd > /dev/null 2>&1` | `cmd *> $null` |
| `VAR=x cmd` | `$env:VAR = 'x'; cmd` |
| `export VAR=x` | `$env:VAR = 'x'` |
| `echo $VAR` | `$env:VAR` |
| `\` at end of line | `` ` `` (backtick) at end of line |
| `cat <<'EOF'` … `EOF` | `@'` … `'@`, closing mark at column 0; prefer a file |
| `cmd > out.txt` | `cmd \| Out-File out.txt -Encoding utf8` (`>` writes UTF-16 in stock 5.1) |
| `./tool arg` with a space in the path | `& "C:\Program Files\Tool\tool.exe" arg` |

## Commands

These rows translate syntax only; they do not make a command safe to run. Two of them cannot be undone:

- `Remove-Item -Recurse -Force` deletes permanently: it skips the Recycle Bin and removes read-only and hidden files. Run it only on a path the task itself created (a build output, a temp folder) after checking what the path holds; for anything else, ask the user first.
- `Stop-Process -Force` ends a process without letting it save or clean up. Stop only a process this session started, by its ID, never by name (see `escape-stuck-tasks`); ask before stopping anything else.

| Unix | PowerShell |
|------|------------|
| `ls -la` | `Get-ChildItem -Force` |
| `cat f` | `Get-Content f` |
| `head -n 20 f` | `Get-Content f -TotalCount 20` |
| `tail -n 20 f` | `Get-Content f -Tail 20` |
| `cmd \| head -20` | `cmd \| Select-Object -First 20` |
| `cmd \| tail -20` | `cmd \| Select-Object -Last 20` |
| `grep -n pat f` | `Select-String -Path f -Pattern pat` |
| `grep -rn pat dir` | `Get-ChildItem dir -Recurse -File \| Select-String pat` |
| `cmd \| grep pat` | `cmd \| Select-String pat` |
| `wc -l f` | `(Get-Content f \| Measure-Object -Line).Lines` |
| `find . -name '*.ts'` | `Get-ChildItem -Recurse -Filter *.ts` |
| `rm -rf dir` | `Remove-Item -Recurse -Force dir` |
| `mkdir -p a/b` | `New-Item -ItemType Directory -Force a/b` |
| `cp -r a b` | `Copy-Item a b -Recurse` |
| `mv a b` | `Move-Item a b` |
| `touch f` | `if (-not (Test-Path f)) { New-Item -ItemType File f }` |
| `which node` | `(Get-Command node).Source` |
| `curl -s url` | `curl.exe -s url` (in 5.1 `curl` is an alias of `Invoke-WebRequest`) |
| `ps aux \| grep node` | `Get-Process node` |
| `kill -9 1234` | `Stop-Process -Id 1234 -Force` |
| `lsof -i :3000` | `Get-NetTCPConnection -LocalPort 3000 -State Listen` |
| `sleep 2` | `Start-Sleep -Seconds 2` |

`ls`, `cat`, `rm`, `cp`, `mv`, and `pwd` exist in PowerShell as aliases, but they take PowerShell parameters: `ls -la` and `rm -rf` fail with "A parameter cannot be found that matches parameter name".
