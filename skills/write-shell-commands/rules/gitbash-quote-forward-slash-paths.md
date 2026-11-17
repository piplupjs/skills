---
title: Quote Windows Paths and Use Forward Slashes in Git Bash
impact: HIGH
impactDescription: an unquoted backslash path loses every separator, and /tmp means a different folder to a native program
tags: gitbash, paths, backslash, msys, tmp, cygpath
---

## Quote Windows Paths and Use Forward Slashes in Git Bash

**Impact: HIGH (an unquoted backslash path loses every separator, and /tmp means a different folder to a native program)**

In Git Bash a backslash is an escape character, so a Windows path pasted as it is loses its separators:

```text
$ cd C:\Users\me\app
bash: cd: C:Usersmeapp: No such file or directory
```

Write Windows paths one of two ways, always in double quotes because `Program Files` and user names contain spaces:

- `"C:/Users/me/app"`: works in Git Bash and in every native Windows program.
- `"/c/Users/me/app"`: works in Git Bash; converted for a native program only when it is a whole argument.

The second form is where it goes wrong. Git Bash rewrites `/c/...` and `/tmp/...` when they stand alone as an argument to a Windows program, but not when they sit inside a string: a path in `python -c "open('/tmp/out.json')"`, in a script's source, in a JSON value, or after `--flag=`. `/tmp` in Git Bash is the user's Temp folder, while `python.exe` and `node.exe` read `/tmp` as `C:\tmp`.

So:

- Paths that a native program will open (Node, Python, .NET, Java, a browser) are written `C:/...`.
- Convert a shell path once when needed: `cygpath -m "$dir"` prints the `C:/...` form.
- Do not build a path from pieces in two styles (`"$TEMP/work/out.json"` gives `C:\Users\me\AppData\Local\Temp/work/out.json`, which only some programs accept). Convert first: `dir="$(cygpath -m "$TEMP")/work"`.

**Incorrect (bash writes to its own /tmp; Python looks in C:\tmp):**

```bash
curl -s https://example.com/data.json -o /tmp/data.json
python -c "import json; print(len(json.load(open('/tmp/data.json'))))"
```

```text
FileNotFoundError: [Errno 2] No such file or directory: '/tmp/data.json'
```

**Correct (one `C:/` path that both sides read the same way, passed as an argument):**

```bash
out="$(cygpath -m "$TEMP")/data.json"
curl -s https://example.com/data.json -o "$out"
python -c "import json, sys; print(len(json.load(open(sys.argv[1], encoding='utf-8'))))" "$out"
```
