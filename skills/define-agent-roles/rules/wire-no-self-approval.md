---
title: The Role That Made a Change Never Gives the Final Verdict
impact: CRITICAL
impactDescription: an author grading its own work reports what it meant to do, and an unguarded role can push or delete on its own
tags: wire, approval, verification, irreversible
---

## The Role That Made a Change Never Gives the Final Verdict

**Impact: CRITICAL (an author grading its own work reports what it meant to do, and an unguarded role can push or delete on its own)**

Wire roles so that:

- The role that wrote the code or tests is not the one that says they pass or are correct. A reviewer or verifier with fresh context does, and the main agent checks that result itself (`verify-before-done`, `check-delegated-work-directly`).
- Irreversible or outward actions (push, publish, deploy, delete, send) belong to one role, which shows the exact action and asks the user first. No other role gets the tools for them.
- When two roles disagree, the disagreement goes to the user with both outputs, not to a vote among roles.

**Incorrect (the implementer closes its own loop):**

```text
implementer: edits code, runs tests, reports "all tests pass", commits and pushes.
```

**Correct (separate verdict, one guarded release step):**

```text
implementer: edits code, returns the diff.
verifier (fresh, read and run only): runs the checks, returns pass/fail with output.
release: shows "git push origin main" and waits for the user's yes.
```
