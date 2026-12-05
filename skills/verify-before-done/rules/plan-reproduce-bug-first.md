---
title: Reproduce the Bug Before Fixing It
impact: CRITICAL
impactDescription: a fix for a bug you never saw cannot be shown to work
tags: plan, bug, repro, debugging
---

## Reproduce the Bug Before Fixing It

**Impact: CRITICAL (a fix for a bug you never saw cannot be shown to work)**

For a reported bug, make it happen first, using the user's steps and inputs as closely as you can. The repro is both the diagnosis and the test: after the fix, run the same repro and show it now passes.

- Capture the repro as a command, a request, or a failing test, so it can be rerun unchanged.
- If it will not reproduce, say so before changing code. Look for what differs (data, version, config, stale state such as caches or lock files) rather than guessing at a fix.
- A fix without a repro is reported as unverified, with the steps the user can run to confirm it.

**Incorrect (fix by reading, verify by hoping):**

```text
User: "Login fails for emails with a plus sign."
The agent spots a regex, edits it, runs the unit tests (all green before and after), reports fixed.
```

**Correct (repro first, same repro after):**

```text
Repro: `curl -s -X POST localhost:3000/login -d 'email=a+b@x.com&password=test'` returns 400
"invalid email". After the fix the same request returns 200.
New test `accepts plus-addressed emails` failed before the fix and passes after.
```
