---
title: Name the Kind of Call Before Launching It
impact: CRITICAL
impactDescription: the only moment a hang can be prevented is before the call starts
tags: bound, classify, watch-mode, servers
---

## Name the Kind of Call Before Launching It

**Impact: CRITICAL (the only moment a hang can be prevented is before the call starts)**

Once a call is running, the agent is not: it cannot look at a clock, read partial output, or cancel. Whatever bounds the call has to be in the call. So before anything that is not an obvious read, name its kind, because each kind is run differently:

| Kind | Tells | Run it |
|------|-------|--------|
| Returns | Reads, searches, `git status`, a formatter on one file | Foreground |
| Long | Test suite, install, build, migration, `docker build`, e2e | Alone, with a timeout from an estimate (`bound-slow-step-alone`, `bound-deadline-sized-to-work`) |
| Never returns | `dev`, `start`, `serve`, `watch`, `--watch`, `-f`, `--follow`, `docker compose up`, `tail -f`, a REPL with no script | Background (`bound-background-what-never-returns`) |
| May prompt | First `npx <pkg>`, `git commit` with no `-m`, `git rebase -i`, `ssh` to a new host, `sudo`, any `create-*` scaffolder | With its flag, or handed to the user (`bound-no-prompts`) |

A name is not a kind. `npm test` may be `jest --watch`; `pnpm check` may start a server first. When the command is a project script you have not run this session, read it before running it.

**Incorrect (the script is run on its name; it is a watcher and never returns):**

```bash
npm test
```

```text
Watch Usage: Press w to show more.
Command did not complete within its 120s timeout and was moved to the background
```

**Correct (read the script, then run the one-shot form):**

```bash
grep -n '"test"' package.json
```

```text
7:    "test": "jest --watch",
```

```bash
npx jest --ci --watchAll=false
```
