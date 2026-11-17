---
title: Set PYTHONUTF8=1 When Python Reads or Prints Non-ASCII Text on Windows
impact: HIGH
impactDescription: a script that is correct fails on the first arrow, emoji, or non-Latin character it prints
tags: gitbash, python, encoding, utf-8, cp1252, windows
---

## Set PYTHONUTF8=1 When Python Reads or Prints Non-ASCII Text on Windows

**Impact: HIGH (a script that is correct fails on the first arrow, emoji, or non-Latin character it prints)**

On Windows, Python before 3.15 uses the system code page (often cp1252) for output that is piped or captured and for `open()` without an `encoding`. An agent's shell tool always captures output, so a script that would print fine in a terminal fails:

```text
UnicodeEncodeError: 'charmap' codec can't encode character '→' in position 12: character maps to <undefined>
```

Reading has the same problem in the other direction: a UTF-8 source file opened without `encoding` raises `UnicodeDecodeError` or, worse, loads with wrong characters and is written back damaged.

Two habits remove it:

- **On the command**: prefix `PYTHONUTF8=1`, which switches standard output and the default of `open()` to UTF-8 for that run. `PYTHONIOENCODING=utf-8` covers standard output only.
- **In the script**: pass `encoding="utf-8"` to every `open()`, `read_text()`, and `write_text()`, and `newline="\n"` when writing a file whose line endings must not change.

Apply it whenever the data can contain anything beyond ASCII: source files with typographic quotes, translations, user names, check marks in test output.

**Incorrect (default encodings on both sides):**

```bash
python -c "print(open('messages/hi.json').read()[:200])"
```

**Correct in Git Bash (UTF-8 for the run, explicit in the call):**

```bash
PYTHONUTF8=1 python -c "print(open('messages/hi.json', encoding='utf-8').read()[:200])"
```

**Correct in PowerShell (an environment variable is set on its own statement):**

```powershell
$env:PYTHONUTF8 = '1'; python -c "print(open('messages/hi.json', encoding='utf-8').read()[:200])"
```

Reference: [Python on Windows: UTF-8 mode](https://docs.python.org/3/using/windows.html#utf-8-mode)
