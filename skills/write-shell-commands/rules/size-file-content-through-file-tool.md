---
title: Create and Edit Files with the File Tool, Never a Heredoc
impact: CRITICAL
impactDescription: a heredoc over 8,000 bytes failed 97% of the time in one measured Windows setup, after the whole file had been generated
tags: size, heredoc, file-tool, windows, command-length
---

## Create and Edit Files with the File Tool, Never a Heredoc

**Impact: CRITICAL (a heredoc over 8,000 bytes failed 97% of the time in one measured Windows setup, after the whole file had been generated)**

A command line has a length limit; a file tool does not. Windows caps a `cmd.exe` command line at 8,191 characters and a process command line at 32,767, and a harness that passes the command through either one loses the tail. The shell then sees a command that stops mid-file and reports a quote error on a line that looks fine:

```text
bash: -c: line 184: unexpected EOF while looking for matching `''
```

Measured over 9,000 heredoc commands in one Windows setup: none failed under 4,000 bytes, failures started at 6,700, and 97% failed over 8,000. The message never mentions length, so the usual reaction is to hunt for a quote and send the same heredoc again.

The file tool is also better on every OS: the user reviews a diff, the encoding and line endings are handled, and nothing in the content is expanded by the shell (`$`, backticks, and `\` in an unquoted heredoc change the file silently).

This covers every way of sending content through a command:

- **Creating**: `cat > f <<'EOF'`, `echo "..." > f`, `printf ... > f`, a PowerShell here-string piped to `Set-Content` or `Out-File`.
- **Editing**: `sed -i`, `perl -pi`, a `python -` or `node -e` script made of `replace()` calls.

Exceptions, each with a short command:

- The harness has no file tool.
- A value produced by a command: `git rev-parse HEAD > VERSION`.
- One mechanical substitution across many files, where one `sed -i 's/old/new/' src/**/*.ts` replaces forty edits.

**Incorrect (the file travels inside the command; a second heredoc in the same command doubles the risk):**

```bash
mkdir -p src/billing && cat > src/billing/invoice.ts <<'EOF'
export function total(lines: Line[]) {
  // ... 150 more lines ...
}
EOF
cat > src/billing/invoice.test.ts <<'EOF'
// ... 120 more lines ...
EOF
npx vitest run src/billing
```

**Correct (one file-tool call per file, then a command that fits on a line):**

```text
Write(file_path="src/billing/invoice.ts", content="...")
Write(file_path="src/billing/invoice.test.ts", content="...")
```

```bash
npx vitest run src/billing
```

Reference: [Command prompt line string limitation](https://learn.microsoft.com/en-us/troubleshoot/windows-client/shell-experience/command-line-string-limitation)
