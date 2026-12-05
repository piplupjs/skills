---
title: When You Cannot Verify Here, Give the Exact Steps
impact: HIGH
impactDescription: "please test it" without steps leaves the check undone
tags: report, handoff, credentials, environment
---

## When You Cannot Verify Here, Give the Exact Steps

**Impact: HIGH ("please test it" without steps leaves the check undone)**

Some checks cannot run in the agent's environment: a physical device, production credentials, a paid third-party sandbox, a GPU, an OS you are not on. Do not skip them silently and do not fake them. Say what could not be checked and why, verify the closest thing you can, and hand the user a check they can run in a minute:

- The exact command, URL, or click path.
- What they need in place (an env var, a device, a running service).
- The expected result, so they know what success looks like.

Never ask the user for secrets to run the check yourself; the steps are theirs to run.

**Incorrect (a vague handoff):**

```text
"I couldn't test the iOS part, please check it."
```

**Correct (a check the user can run):**

```text
"Not verified: the share sheet on iOS (no simulator here). Verified: the share payload
builder, 6/6 unit tests. To check: `pnpm ios`, open any note, tap Share -> Copy;
the clipboard should hold the note title and the https://app.example.com/n/<id> link."
```
