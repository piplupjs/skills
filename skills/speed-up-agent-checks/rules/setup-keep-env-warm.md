---
title: Keep the Environment Warm
impact: CRITICAL
impactDescription: starting the app, database, and type checker per check costs more than most changes
tags: setup, watch, dev-server, database, background
---

## Keep the Environment Warm

**Impact: CRITICAL (starting the app, database, and type checker per check costs more than most changes)**

Start the slow parts once per session, in the background, and have each check reuse them:

- **Watchers**: a type checker and test runner in watch mode recheck only what changed. The agent reads their latest output instead of running them again.
- **Dev server**: tests and E2E runs connect to the running app (Playwright `reuseExistingServer: true`).
- **Database and containers**: started once, reset per test by transaction or template database, not recreated.
- **Login state**: saved once (Playwright `storageState`), not repeated per test.

Start each with a readiness check and stop what you started at the end of the session (see `escape-stuck-tasks`). With several agents at once, give each its own port and database so they do not reset each other's state.

**Incorrect (cold start per check):**

```text
Each check: docker compose up -d && pnpm dev & sleep 20 && pnpm e2e    -> 1m40s
```

**Correct (started once, read many times):**

```text
Session start (background): docker compose up -d; pnpm dev; pnpm tsc -b -w
Each check: read tsc watch output, then `pnpm playwright test e2e/cart.spec.ts:18`  -> 6s
Session end: stop the three background tasks.
```
