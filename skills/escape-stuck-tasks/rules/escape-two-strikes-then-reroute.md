---
title: Two Hangs of One Cause Close the Route
impact: HIGH
impactDescription: the third attempt is where a ten-minute problem becomes an hour, and where an unattended run stops making progress
tags: escape, retries, fallback, blocked, reporting
---

## Two Hangs of One Cause Close the Route

**Impact: HIGH (the third attempt is where a ten-minute problem becomes an hour, and where an unattended run stops making progress)**

Count hangs per cause, not per command: three differently worded commands that all wait on the same dead registry are three hangs of one cause. After the second, that route is closed for the session. There is no third attempt.

Then, in this order:

1. **Another route to the same result.** Type-check and unit tests instead of an e2e suite that cannot start; reading the source instead of running the tool; a static check instead of a live server; a cached or vendored copy instead of the network.
2. **The rest of the task.** Whatever does not depend on the blocked step still gets done. One blocked step is not a blocked task.
3. **A report of the blocked step**: what hung, what the last lines said, the two things tried, and the exact command the user can run (`finish-report-the-hang`).

Never:

- A third run of a form that hung twice, with or without a longer timeout.
- Waiting for the user to notice. An unattended run ends with a report, not with a wait.
- A weaker check reported as the stronger one.

**Incorrect (the same cause four times, then silence):**

```text
pnpm test:e2e                          -> hung (browser download stalls)
pnpm test:e2e --project=chromium       -> hung (browser download stalls)
npx playwright install && pnpm test:e2e -> hung (browser download stalls)
pnpm test:e2e, timeout 600s            -> hung
```

**Correct (two strikes, a fallback, the rest of the work, and a report):**

```text
pnpm test:e2e                          -> hung; tail: "Downloading Chromium ... 0%"
Cause: network (browser download). Probe: curl to the CDN -> UNREACHABLE.
npx playwright install chromium, 60s   -> hung at 0% again. Second hang of this cause: route closed.

Fallback: pnpm tsc --noEmit -> clean; pnpm vitest run src/checkout -> 42 passed.
Continued: updated the changelog and the docs page.

Report: "E2E was not run: the Playwright browser download stalls at 0% (CDN unreachable from
this machine, tried twice). Type-check and the 42 checkout unit tests pass. To run it yourself:
`npx playwright install chromium` then `pnpm test:e2e`."
```
