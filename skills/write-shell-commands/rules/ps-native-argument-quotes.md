---
title: Keep Double Quotes out of Arguments to Native Programs in PowerShell 5.1
impact: MEDIUM
impactDescription: a jq filter or JSON argument arrives split into several arguments, and the program reports a count or parse error
tags: powershell, quoting, native-commands, jq, gh, json
---

## Keep Double Quotes out of Arguments to Native Programs in PowerShell 5.1

**Impact: MEDIUM (a jq filter or JSON argument arrives split into several arguments, and the program reports a count or parse error)**

Windows PowerShell 5.1, and PowerShell 7 before 7.3, hand arguments to a native program (`gh`, `jq`, `git`, `curl.exe`, `node`, `uv`) without escaping the double quotes inside them. A single-quoted argument that contains `"` reaches the program with the quotes removed and, when it also contains spaces, as several arguments:

```text
accepts at most 1 arg(s), received 5
failed to parse jq expression (line 1, column 7)
json.decoder.JSONDecodeError: Expecting property name enclosed in double quotes
```

It shows up with jq filters that build strings (`"\(.name) \(.size)"`), with inline JSON (`'{"project": "docs"}'`), and with commit or PR text that quotes a word. Cmdlets are not affected; only programs started as a separate process.

Choose in this order:

1. **The POSIX shell**, if the harness has one: single quotes there are literal, and the documented form of the command works as written.
2. **A file**: put the JSON or filter in a file and pass the file (`--input body.json`, `-F field=@file`, `jq -f filter.jq`, `git commit -F message.txt`).
3. **No inner double quotes**: rewrite the argument so it needs none (jq: `[.name, .size] | @tsv` instead of `"\(.name)\t\(.size)"`).
4. **Backslash-escape the inner quotes** (`'{\"project\": \"docs\"}'`) only as a last resort: it is right in 5.1 and wrong in 7.3 and later, which escape for you.

**Incorrect (the filter has spaces and double quotes; gh receives five arguments):**

```powershell
gh pr view 2 --json state,headRefName --jq '.state + " " + .headRefName'
```

```text
accepts at most 1 arg(s), received 5
```

**Correct (sent to the POSIX shell unchanged):**

```bash
gh pr view 2 --json state,headRefName --jq '.state + " " + .headRefName'
```

**Correct (PowerShell only: a filter that needs no double quotes):**

```powershell
gh pr view 2 --json state,headRefName --jq '[.state, .headRefName] | @tsv'
```

Reference: [about_Parsing: passing arguments to native commands](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_parsing)
