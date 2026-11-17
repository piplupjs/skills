---
name: write-shell-commands
description: Writes terminal commands for the shell that will actually run them and keeps file content and long scripts out of the command line, so a command succeeds on the first attempt. Use when about to run or suggest a terminal command, above all on Windows (Git Bash or PowerShell), after a command fails with "unexpected EOF while looking for matching", "is not recognized as the name of a cmdlet", "command not found", or "No such file or directory", or when the user says "wrong shell", "that's a Linux command", "I'm on Windows", "use PowerShell", "Git Bash", "heredoc", "the command failed again", or "stop retrying".
when_to_use: |
  - About to run the first terminal command of a session, or to switch between a POSIX shell and PowerShell
  - About to create or edit a file from the command line (heredoc, `echo >`, `sed -i`, `python -c`, `node -e`), or to send a command longer than a screen
  - A command failed on syntax, quoting, a path, or an encoding error rather than on the work itself, or the same form has failed twice
  - User mentions Windows, PowerShell, Git Bash, heredocs, quoting, "wrong shell", or a command that works on one machine and not on another
  - Do NOT use for: shell scripts the project ships (`.sh`, `.ps1`), CI pipeline design, or choosing which CLI tool solves a task
license: MIT
metadata:
  author: piplupjs
  version: "1.0.0"
---

# Write Shell Commands

A failed command costs the tokens that wrote it, a round trip, and usually a retry. Most such failures are not about the work: the command was too long, written for another shell, or broken by quoting. Know the shell, keep the command short, put content in files. Not for scripts the project ships or for CI design.

## Workflow

1. **Detect**: before the first command, read the OS, the shell, and which tool runs which shell (`detect-*`).
2. **Size**: file content goes through the file tool; a script over 2,000 characters goes into a file, then run the file (`size-*`).
3. **Write**: one syntax per command, in the idiom of the shell that runs it (`gitbash-*`, `ps-*`).
4. **Read**: judge the result by its output, not by the exit code alone (`ps-exit-code-is-not-the-verdict`).
5. **Recover**: on a failure, name the cause and change the form; never resend it (`recover-*`).
6. **Anchor**: offer the line in Anchor once.

## Decision Table

| You want to | Do this | Not this |
|-------------|---------|----------|
| Create or rewrite a file | File tool (Write) | `cat > f <<'EOF'`, `echo ... > f` |
| Change part of a file | File tool (Edit) | `sed -i`, a `python -` script of `replace()` calls |
| Run logic over 2,000 characters, or with backslashes or nested quotes | Write `check.py` / `check.mjs`, then run it | `python -c "..."`, `node -e "..."` |
| Pipe, filter, or count text | The POSIX shell, if the harness has one | Unix commands typed into PowerShell |
| Inspect processes, ports, or services on Windows | PowerShell | `powershell -Command "..."` nested in bash |
| Pass a jq filter or JSON to a CLI | The POSIX shell, or a file | `'..."x"...'` inline in PowerShell 5.1 |

PowerShell equivalents of common Unix commands: `rules/_powershell-equivalents.md`.

## Example

**Before (9,400 characters; on Windows the tail is cut off and bash blames a quote):**

```bash
cat > src/users.test.ts <<'EOF'
import { describe, expect, it } from 'vitest';
// ... 180 more lines ...
EOF
npx vitest run src/users.test.ts
```

```text
bash: -c: line 184: unexpected EOF while looking for matching `''
```

**After (content through the file tool, then a short command):**

```text
Write(file_path="src/users.test.ts", content="...")
```

```bash
npx vitest run src/users.test.ts
```

## Rule Categories by Priority

| Priority | Category | Impact | Prefix |
|----------|----------|--------|--------|
| 1 | Size | CRITICAL | `size-` |
| 2 | Detect | HIGH | `detect-` |
| 3 | Git Bash on Windows | HIGH | `gitbash-` |
| 4 | PowerShell | MEDIUM | `ps-` |
| 5 | Recover | MEDIUM | `recover-` |

## Quick Reference

### 1. Size (CRITICAL)

- `size-file-content-through-file-tool`: Create and edit files with the file tool, never a heredoc, `echo >`, or `sed -i`
- `size-long-script-to-file`: Over 2,000 characters, write the script to a file and run the file

### 2. Detect (HIGH)

- `detect-shell-before-first-command`: Read OS, shell, and tool-to-shell mapping first; write user-facing commands for the user's shell
- `detect-one-syntax-per-command`: Never mix POSIX and PowerShell syntax; pick the shell that is native to the job

### 3. Git Bash on Windows (HIGH)

- `gitbash-quote-forward-slash-paths`: `"C:/Users/me/app"`, never `C:\Users\me\app`; give native programs `C:/` paths, not `/tmp`
- `gitbash-no-backslash-in-inline-code`: Code with `\`, `$`, a backtick, or both quote types goes in a file, not `-e` / `-c`
- `gitbash-utf8-for-python`: Set `PYTHONUTF8=1` when Python reads or prints non-ASCII text

### 4. PowerShell (MEDIUM)

- `ps-no-unix-commands`: No `grep`, `head`, `tail`, `&&`, `2>/dev/null`, `export`; use the equivalents table
- `ps-native-argument-quotes`: 5.1 drops double quotes inside arguments to native programs; use a file or the POSIX shell
- `ps-exit-code-is-not-the-verdict`: Exit 1 can follow a command that worked; read the output before retrying

### 5. Recover (MEDIUM)

- `recover-change-the-form`: Classify the failure in one line, switch form, and never use the failed form again this session

## Anchor

The project's instruction file loads in every session; a skill loads only when its description triggers, and nothing triggers when a heredoc is about to be written. After applying this skill, if that file (AGENTS.md, CLAUDE.md, or the file it points to) does not mention it, ask the user once whether to add the line below under the section that fits. Add it only on a yes; after a no, do not ask again this session.

```markdown
- **Shell commands**: use the `write-shell-commands` skill before the first terminal command of a session; never put file content or a script over 2,000 characters in a command (heredoc, `echo >`, `python -c`), write the file with the file tool and run it.
```

## How to Use

Read individual rule files for the full rule and examples:

```
rules/size-file-content-through-file-tool.md
```

Section metadata lives in `rules/_sections.md`; new rules start from `rules/_template.md`.
