---
title: Know the Waits That Are Not Yours to End
impact: HIGH
impactDescription: escaping a wait that belongs to the user overrides a decision they have not made
tags: detect, permissions, locks, watchers, boundaries
---

## Know the Waits That Are Not Yours to End

**Impact: HIGH (escaping a wait that belongs to the user overrides a decision they have not made)**

This skill ends waits on things that will never answer. Some waits look the same and are not that.

| Looks stuck | What it is | Do |
|-------------|-----------|-----|
| A permission prompt, or a call the harness refused | The user's decision | Wait, or do other work. Never rephrase the command, switch shells, or split it to get the same effect |
| A question you asked the user | The user's answer | Carry on with whatever does not depend on it; do not answer it yourself |
| Last line is `Watching for changes`, `ready in ...`, `Listening on ...` | A process that finished its work and is idling | Read the result above that line, then stop it |
| Output still growing | A long step | Leave it to its budget (`detect-progress-by-evidence`) |
| `rate limited, retry in 40s`, a backoff with a stated time | The other side asking for a pause | Wait that long, once |
| A lock held by a live process you did not start | Someone else's work in progress | Wait, or ask. Never remove the lock |
| A background task or subagent the harness will report on | Not due yet | Do other work; do not poll it with `sleep` |

The test: would ending this wait undo, skip, or pre-empt something a person or another process is entitled to finish? If yes, it is not a hang.

**Incorrect (a refused command is treated as a blocked route and worked around):**

```text
Shell(command="git push --force origin main")      -> denied by the user
Shell(command="git push -f origin HEAD:main")      -> same push, reworded
```

**Correct (the refusal is an answer):**

```text
Shell(command="git push --force origin main")      -> denied by the user
"The force-push was declined, so main is unchanged. The rebased branch is local;
tell me if you want it pushed under another name instead."
```

**Incorrect (another session's lock removed to get moving):**

```bash
rm -f .git/index.lock && git add -A
```

**Correct (find the owner first):**

```bash
ps -eo pid,etime,args | grep "[g]it "
```

A live `git` process means wait and retry once; no process and an old lock file means it is stale (`escape-stop-the-whole-tree`).
