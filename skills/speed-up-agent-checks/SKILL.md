---
name: speed-up-agent-checks
description: Makes the check loop an agent runs after each change fast, by measuring where the time goes, removing the fixed costs paid before any test runs, splitting checks into tiers with time budgets, and writing the fast commands into the project's instruction file. Use when a small change takes minutes to test, when agents keep running the full suite, or when the user says "tests are slow", "takes forever to test", "agent is slow", "slow feedback loop", "only run affected tests", "test only what changed", "speed up the test suite", or "why does a one-line change take so long".
when_to_use: |
  - Testing a one-line change takes minutes, or an agent spends more time checking than editing
  - Agents run the whole suite, the E2E suite, or a full build after every edit because no faster command is written down
  - Setting up a project for agent work: no single-test, affected-test, or watch command exists yet
  - User mentions slow tests, slow CI for small changes, test selection, "affected" or "changed" tests, watch mode, or tiers of checks
  - Do NOT use for: deciding what proves one change works (verify-before-done), a command that hangs (escape-stuck-tasks), or making the application itself run faster
license: MIT
metadata:
  author: piplupjs
  version: "1.0.0"
---

# Speed Up Agent Checks

When a small change is slow to test, the tests are rarely the problem: install, build, type check, app start, and test-runner start are paid before the first test runs, and the agent pays them again on every check. Measure first, remove fixed costs before cutting tests, then write the fast path down so every session uses it. Not for proving one change works, or for app performance.

## Workflow

1. **Measure**: time each phase of one trivial change, three runs, same conditions (`measure-*`).
2. **Remove fixed cost**: no repeated install, build, or seed; keep the environment warm (`setup-*`).
3. **Tier**: fast, affected, and full checks, each with a budget; prove the selection misses nothing (`select-*`).
4. **Record**: exact commands per tier in the instruction file; optionally a hook (`record-*`).
5. **Re-measure**: same change, same conditions; report before and after.
6. **Anchor**: offer the line in Anchor once.

## Where the Time Goes

| Phase | Usual cause | First fix |
|-------|-------------|-----------|
| Install | Runs on every check | Only when the lockfile changes |
| Build / type check | Whole project, cold | Incremental or watch mode |
| App or DB start | Booted per run | Keep running; tests connect |
| Runner start | Transforms thousands of files | Faster transformer; no barrel imports |
| Tests | Full suite for a local change | Single file or affected tier |
| Agent | Reads full logs, reruns all | `--bail`, quiet reporter, failed first |

Commands per tool for each tier: `rules/_fast-commands.md`.

## Example

**Before (each check pays every fixed cost):**

```text
pnpm install && pnpm build && pnpm test   -> 4m10s for a one-line change
  install 38s, build 61s, Jest start 52s, 1,900 tests 79s
```

**After (warm environment, tiers recorded in AGENTS.md):**

```text
Fast:     pnpm vitest related src/cart/total.ts --run --bail 1   -> 4s
Affected: pnpm turbo run test --filter=...[HEAD^1]               -> 48s
Full:     CI only
```

## Rule Categories by Priority

| Priority | Category | Impact | Prefix |
|----------|----------|--------|--------|
| 1 | Measure | CRITICAL | `measure-` |
| 2 | Setup | CRITICAL | `setup-` |
| 3 | Select | HIGH | `select-` |
| 4 | Record | HIGH | `record-` |
| 5 | Design | MEDIUM | `design-` |

## Quick Reference

### 1. Measure (CRITICAL)

- `measure-phases-first`: Time each phase of one trivial change before changing anything
- `measure-same-conditions`: Before and after on the same machine, cache state, and change

### 2. Setup (CRITICAL)

- `setup-cut-fixed-cost-first`: Remove repeated install, build, and seed before cutting tests
- `setup-keep-env-warm`: Watchers, server, and database stay up; the agent reads, not restarts
- `setup-parallel-within-cores`: Workers up to the cores free; more is slower

### 3. Select (HIGH)

- `select-tier-the-checks`: Fast, affected, full, each with a time budget
- `select-prove-the-selection`: Replay past failures before trusting an affected rule
- `select-maintain-tiers`: Slow or flaky tests leave the fast tier

### 4. Record (HIGH)

- `record-commands-in-instructions`: Exact command per tier in the instruction file
- `record-hook-the-fast-check`: Run the fast tier on edit, not by choice

### 5. Design (MEDIUM)

- `design-test-the-narrowest-boundary`: Logic in pure functions, tested without the app

## Anchor

The project's instruction file loads in every session; a skill loads only when its description triggers. After applying this skill, if that file (AGENTS.md, CLAUDE.md, or the file it points to) does not mention it, ask the user once whether to add the line below under the section that fits. Add it only on a yes; after a no, do not ask again this session.

```markdown
- **Fast checks**: when testing a small change is slow, use the `speed-up-agent-checks` skill; while iterating, run the fast-tier command for the file you changed, never the full suite.
```

## How to Use

Read individual rule files for the full rule and examples:

```
rules/setup-cut-fixed-cost-first.md
```

Section metadata lives in `rules/_sections.md`; new rules start from `rules/_template.md`. Which checks prove a change: `verify-before-done`. Deadlines for slow runs: `escape-stuck-tasks`.
