---
title: Over 2,000 Characters, Write the Script to a File and Run the File
impact: CRITICAL
impactDescription: keeps every command far below the length where the tail is cut off, and removes a layer of quoting
tags: size, inline-script, python, node, scratch
---

## Over 2,000 Characters, Write the Script to a File and Run the File

**Impact: CRITICAL (keeps every command far below the length where the tail is cut off, and removes a layer of quoting)**

A one-off script for analysis, a migration check, or a data fix is still content. Sent inline (`python - <<'EOF'`, `python -c`, `node -e`, `powershell -Command`) it has the same length limit as a heredoc (`size-file-content-through-file-tool`) and one more layer of quoting to get wrong.

Budget per command:

| Command length | Do |
|----------------|----|
| Under 2,000 characters | Inline is fine |
| 2,000 to 4,000 | Move the script to a file |
| Over 4,000 | Never send; no exception |

Characters outside ASCII count two or three bytes each, so text in another script or with typographic quotes reaches the limit sooner.

Where the file goes:

- The session's scratch or temp directory, if the harness names one; otherwise the OS temp directory. Not the repository, unless the user wants to keep the script.
- One script per file, with a name that says what it checks (`count-failures.mjs`, not `tmp.js`).
- Pass inputs as arguments (`node count-failures.mjs logs/ out.json`) so the script is rerun without rewriting it.

A script in a file also survives a failure: fix one line with the edit tool instead of generating the whole command again.

**Incorrect (a 6,000-character analysis script regenerated in full on every attempt):**

```bash
python - <<'EOF'
import json, pathlib
# ... 140 lines that walk a directory, parse logs, and print a table ...
EOF
```

**Correct (written once, run by name, edited in place when it needs a fix):**

```text
Write(file_path="<scratch>/summarize-logs.py", content="...")
```

```bash
python "<scratch>/summarize-logs.py" logs/ --since 2026-10-01
```
