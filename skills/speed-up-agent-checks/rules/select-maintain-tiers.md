---
title: Move Slow or Flaky Tests Out of the Fast Tier
impact: MEDIUM
impactDescription: the fast tier slows down one added test at a time until agents stop using it
tags: select, tiers, flaky, maintenance
---

## Move Slow or Flaky Tests Out of the Fast Tier

**Impact: MEDIUM (the fast tier slows down one added test at a time until agents stop using it)**

Tiers decay. Each new test lands in the fast tier by default, and one slow or flaky test makes every check slower or makes the agent rerun it. When the fast tier goes over its budget, or a test fails and then passes on rerun:

- List the slowest tests (`--durations=10`, Vitest and Jest per-file times).
- Move a test that starts a server, a container, or a browser to the affected or full tier, with a tag or folder that makes the tier visible (`@slow`, `*.int.test.ts`).
- Quarantine a flaky test with a tag and a tracking note; do not leave it where it trains agents to rerun failures.

Do this when you notice it, not in a later cleanup.

**Incorrect (the budget quietly raised):**

```text
Fast tier now takes 75s. Updated AGENTS.md: "fast tier, under 90s".
```

**Correct (the cause moved out):**

```text
Fast tier 75s. `--durations=5`: checkout.test.ts 41s (starts Stripe mock server).
Renamed to checkout.int.test.ts (affected tier). Fast tier: 29s.
```
