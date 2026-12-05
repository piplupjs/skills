---
title: Verify What the User Asked For, Not a Proxy
impact: CRITICAL
impactDescription: a green check on a nearby case leaves the reported case broken
tags: exercise, proxy, acceptance, repro
---

## Verify What the User Asked For, Not a Proxy

**Impact: CRITICAL (a green check on a nearby case leaves the reported case broken)**

Check the exact case the user described: their input, their command, their page, their environment where possible. A nearby test that happens to touch the same function is a proxy, and proxies pass while the real case still fails.

Common proxies to refuse:

- An existing test that was already green before the change.
- A simpler input than the one reported (ASCII instead of the emoji that broke it).
- A different entry point (calling the function directly when the bug was in the HTTP route).
- A file timestamp, a log line, or a cached screenshot instead of the current result.

If the exact case cannot run here, verify the closest one you can, name it as a substitute, and give the user the steps for the real one.

**Incorrect (a proxy stands in for the report):**

```text
User: "Uploading report.xlsx over 10 MB times out."
The agent runs the upload unit test with a 2 KB fixture, sees it pass, reports fixed.
```

**Correct (the reported case):**

```text
Generated a 12 MB .xlsx with `node scripts/gen-xlsx.js 12`, uploaded it with
`curl -F file=@big.xlsx localhost:3000/upload`: 201 in 4.1 s (was a 30 s timeout before).
```
