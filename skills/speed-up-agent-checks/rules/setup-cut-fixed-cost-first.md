---
title: Remove Fixed Costs Before Cutting Tests
impact: CRITICAL
impactDescription: fixed costs are paid on every check, however small the change
tags: setup, install, build, typecheck, startup
---

## Remove Fixed Costs Before Cutting Tests

**Impact: CRITICAL (fixed costs are paid on every check, however small the change)**

Cutting tests trades away coverage. Removing repeated setup does not. Go through the fixed costs first:

| Fixed cost | Remove it by |
|------------|--------------|
| Install on every check | Install only when the lockfile changes |
| Full build before tests | Run tests from source (Vitest, ts-node with SWC); build in CI |
| Whole-project type check | `tsc -b` incremental, or type check only the changed package |
| Slow transform at runner start | `@swc/jest` or Vitest instead of Babel; drop unused transforms |
| Barrel imports (`index.ts` re-exports) | Import from the module, so one test does not load half the app |
| Migrations and seed per run | A template database, or a transaction rolled back per test |
| Heavy global setup for unit tests | Move it to the integration project only |

Only when the fixed cost is small does test selection (`select-tier-the-checks`) give the next gain.

**Incorrect (fewer tests, same overhead):**

```text
Skipped the integration folder to save time. Check went from 3m10s to 2m50s:
install, build and migrations still ran.
```

**Correct (overhead gone, same tests):**

```text
Removed `pnpm install` and `pnpm build` from `test:agent`; switched to @swc/jest.
3m10s -> 52s, the same 1,240 tests.
```
