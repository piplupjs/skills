---
title: Code with Backslashes, Dollar Signs, or Both Quote Types Goes in a File
impact: HIGH
impactDescription: the shell rewrites the code before the interpreter sees it, and the error points at code that was never written
tags: gitbash, bash, inline-code, node, python, quoting, backslash
---

## Code with Backslashes, Dollar Signs, or Both Quote Types Goes in a File

**Impact: HIGH (the shell rewrites the code before the interpreter sees it, and the error points at code that was never written)**

Code passed to `node -e "..."` or `python -c "..."` is first a shell string. Inside double quotes the shell consumes `\\`, `\"`, `$name`, `${name}`, and backticks, so the interpreter receives different code from what was typed:

| Typed inside `"..."` | Interpreter receives | Result |
|----------------------|----------------------|--------|
| `'\\'` | `'\'` | Unterminated string |
| `` `${name}.mjs` `` | the output of running `.mjs` as a command | Empty string or a shell error |
| `"$1"` in a regex replacement | an empty string | Silent wrong output |
| `\n` in a regex | `\n` (kept), but `\\n` becomes `\n` | Off-by-one escaping |

This applies to any bash, and it is frequent on Windows because Windows paths bring backslashes into the code.

Inline is safe only when all of these hold:

- one line, under about 200 characters;
- no backslash, no `$`, no backtick;
- one quote type inside, the other outside (`node -e 'console.log("ok")'`).

Otherwise write a file and run it (`size-long-script-to-file`). A quoted heredoc (`<<'EOF'`) does keep the code literal, but only use it for a few lines: its length limit is the first rule of this skill.

**Incorrect (bash turns `'\\'` into `'\'`, Node reports a syntax error in code that looks correct):**

```bash
npx eslint . -f json | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{for(const f of JSON.parse(s))console.log(f.filePath.split('\\').pop(),f.errorCount)})"
```

```text
[eval]:1
SyntaxError: Invalid or unexpected token
```

**Correct (the code in a file, where a backslash is a backslash):**

```text
Write(file_path="<scratch>/eslint-counts.mjs", content="...")
```

```bash
npx eslint . -f json | node "<scratch>/eslint-counts.mjs"
```
