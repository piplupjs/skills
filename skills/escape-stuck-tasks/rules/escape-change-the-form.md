---
title: After a Hang, Change the Form, Not the Timeout
impact: HIGH
impactDescription: in one measured setup, a command cut off by a timeout was sent again unchanged 37 times
tags: escape, retries, diagnosis, form
---

## After a Hang, Change the Form, Not the Timeout

**Impact: HIGH (in one measured setup, a command cut off by a timeout was sent again unchanged 37 times)**

A command that hung will hang again for the same reason. A longer timeout is the right answer to exactly one diagnosis: slow, with evidence of progress. Every other cause needs a different command.

| Cause (from `escape-inspect-before-kill`) | Change to |
|-------------------------------------------|-----------|
| Prompt, editor, pager | The non-interactive flag (`bound-no-prompts`); or hand the command to the user |
| Watcher or server in the foreground | The one-shot form, or background plus a readiness check (`bound-background-what-never-returns`) |
| Waiting for a server nobody started | Start it in the background first, then the command |
| Network | One bounded probe (`curl -sfI -o /dev/null --max-time 10 <host>`); then a timeout on the real command, an offline or cached mode, or a different source |
| Lock | Find the owner; wait for a live one, remove a stale one (`escape-stop-the-whole-tree`) |
| Leftover process on the port | Stop your leftover; or run on another port |
| Slow, progressing | Narrow the scope; or run in the background and do other work |
| Unknown | A smaller reproduction: one file, verbose output, a 30-second inner timeout |

Then:

- **One cause, one change.** Changing three things at once leaves you unable to say which mattered.
- **A form that hung is retired for the session**, the same as a form that failed.
- **Do not paper over it.** Deleting the test that hangs, skipping the hook, or adding `|| true` changes the result, not the form (`finish-report-the-hang`).

**Incorrect (same command, longer limit, twice):**

```text
Shell(command="pnpm install")                    -> timed out after 120s
Shell(command="pnpm install", timeout="600s")    -> timed out after 600s
```

**Correct (cause named, then one change that addresses it):**

```text
Shell(command="pnpm install")                    -> timed out after 120s
Shell(command="tail -n 5 <task output>")         -> "GET https://registry.internal/... retrying (4/5)"
Cause: network; the private registry is not answering.
Shell(command="curl -sfI -o /dev/null --max-time 10 https://registry.internal/ && echo reachable || echo UNREACHABLE")
-> UNREACHABLE
Shell(command="timeout 100 pnpm install --offline > install.log 2>&1; echo \"exit $?\"")
```
