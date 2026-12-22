---
title: After a Failure, Classify the Cause and Change the Form
impact: MEDIUM
impactDescription: more than a quarter of oversized-heredoc failures in one measured setup were followed by another heredoc
tags: recover, retries, classification, errors
---

## After a Failure, Classify the Cause and Change the Form

**Impact: MEDIUM (more than a quarter of oversized-heredoc failures in one measured setup were followed by another heredoc)**

A failed command says one of two things: the work failed (a test is red, a file is missing) or the command never did the work (it was cut off, parsed by the wrong shell, or rewritten by quoting). Only the second kind is this skill's business, and resending the same form with a small change is the usual way one failure becomes three.

Before the next command, name the cause in one line:

| Error text | Cause | Change to |
|------------|-------|-----------|
| `unexpected EOF while looking for matching` near the end of a long command | Size | File tool, or a script file (`size-*`) |
| `is not recognized as the name of a cmdlet`, `not a valid statement separator`, `command not found` | Wrong shell | The other tool, or the equivalent (`detect-*`, `ps-no-unix-commands`) |
| `SyntaxError` at `[eval]:1` or `<string>`, `accepts N arg(s), received M`, `failed to parse jq` | Quoting | A file, or the POSIX shell (`gitbash-no-backslash-in-inline-code`, `ps-native-argument-quotes`) |
| `No such file or directory` with a path missing its separators, or a path the shell just wrote | Path | `"C:/..."` (`gitbash-quote-forward-slash-paths`) |
| `'charmap' codec can't encode` | Encoding | `PYTHONUTF8=1` (`gitbash-utf8-for-python`) |
| Exit 1 with correct output | Not a failure | Nothing; read the output (`ps-exit-code-is-not-the-verdict`) |
| No error: the command timed out, was moved to the background, or printed nothing | A hang, not a failure | Do not resend it with a longer timeout; read its last lines first (the `escape-stuck-tasks` skill, if installed) |
| The harness refused the command (blocked, denied, outside the allowed folders) | Policy | Read the message and do what it says; do not rephrase the command to get past it |
| Anything else | The work itself | Fix the work, not the command |

Then:

- **Change the form, not the details.** A cut-off heredoc is not fixed by another delimiter or by escaping a quote.
- **A form that failed is retired for the session.** Do not come back to it ten commands later.
- **Two failures of the same cause**: stop and take the file route, which has neither a length limit nor a quoting layer.
- **Make it stick**: if the project keeps agent rules (AGENTS.md) and the cause is specific to this machine or project, offer to record it there, and add it only on a yes.

**Incorrect (same form three times, each one regenerating the whole file):**

```text
cat > report.md <<'EOF' ...9,000 characters... EOF   -> unexpected EOF while looking for matching `''
cat > report.md <<'DOC' ...9,000 characters... DOC   -> unexpected EOF while looking for matching `''
cat > report.md <<"EOF" ...escaped quotes...  EOF    -> unexpected EOF while looking for matching `"'
```

**Correct (one line of diagnosis, then another form):**

```text
cat > report.md <<'EOF' ...9,000 characters... EOF   -> unexpected EOF while looking for matching `''
Cause: size (the error is near the end of a long command). No more heredocs this session.
Write(file_path="report.md", content="...")          -> ok
```
