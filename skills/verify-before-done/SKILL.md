---
name: verify-before-done
description: Makes an agent prove a change works by running the changed behaviour before it reports the task done, and report exactly what was and was not verified. Use when about to say a task, fix, or feature is done, when fixing a reported bug, or when the user says "did you test it?", "does it actually work?", "prove it", "verify", "make sure it works", "it still doesn't work", or "you said it was fixed".
when_to_use: |
  - About to report a code change, bug fix, feature, or config change as done, even if the user never asked for a test
  - Fixing a reported bug: reproduce it first, then show the same repro passing
  - Only a build, type check, or lint has run so far, or the test output was truncated or not read
  - User says "did you test it?", "does it work?", "prove it", "verify", "it still doesn't work", or "you said it was fixed"
  - Do NOT use for: writing a test suite as the task itself, pure questions or explanations with no change, or code structure and style (coding-principles)
license: MIT
metadata:
  author: piplupjs
  version: "1.1.0"
---

# Verify Before Done

"Done" is a claim about behaviour, so it needs evidence of behaviour. Before reporting a change done, run the thing that changed, read what it did, and say plainly what was verified and what was not. A build, a type check, or a lint is a precondition, not proof. Not for writing a test suite as the task itself, or for code style.

## Workflow

1. **Plan**: before editing, name the observable result that proves success and how to get it; for a bug, reproduce it first (`plan-*`).
2. **Change**: make the fix at the root cause, not where the symptom shows (`check-fix-root-not-symptom`).
3. **Exercise**: run the changed path itself: the repro, a test that fails without the change, the CLI, the endpoint, the page (`exercise-*`).
4. **Check**: read the output, run the related existing tests, inspect delegated work directly (`check-*`).
5. **Report**: what was verified and how, what was not and why, with exact steps for the user where you could not check (`report-*`).
6. **Anchor**: offer the line in Anchor once.

## What Counts as Proof

| Change | Proof | Not proof |
|--------|-------|-----------|
| Bug fix | The reported repro, failing before and passing after | A nearby test that was already green |
| Logic | A test that fails without the change and passes with it | "It compiles", "types check" |
| CLI or script | Run it with real arguments, read the output | Exit code 0 alone |
| API endpoint | Call it, check status and body | The handler "looks right" |
| UI | Load the page, do the action, look (screenshot) | The component renders in a unit test |
| Config or infra | The tool reads it: a dry run, a plan, a restart | Valid YAML |

## Anchor

The project's instruction file loads in every session; a skill loads only when its description triggers. After applying this skill, if that file (AGENTS.md, CLAUDE.md, or the file it points to) does not mention it, ask the user once whether to add the line below under the section that fits. Add it only on a yes; after a no, do not ask again this session.

```markdown
- **Verify before done**: before reporting a task done, use the `verify-before-done` skill: run the changed behaviour and say what was verified and what was not; "it compiles" is not proof.
```

## Example

**Before (a claim with no evidence):**

```text
Fixed the date bug, tests pass.
```

**After (the repro, the proof, and the gap):**

```text
Fixed: invoices dated 31 Jan showed due date 3 Mar. Cause: addMonths overflowed the day.
Repro: `node scripts/due.js 2026-01-31` printed 2026-03-03 before, prints 2026-02-28 now.
New test `addMonths clamps to month end` failed before the fix, passes after.
Related: `pnpm test src/billing` 48/48 pass.
Not verified: the PDF export path, which needs the print service; run `pnpm dev:print`
and export invoice INV-1042 to check.
```

## Rule Categories by Priority

| Priority | Category | Impact | Prefix |
|----------|----------|--------|--------|
| 1 | Plan | CRITICAL | `plan-` |
| 2 | Exercise | CRITICAL | `exercise-` |
| 3 | Check | HIGH | `check-` |
| 4 | Report | HIGH | `report-` |

## Quick Reference

### 1. Plan (CRITICAL)

- `plan-define-proof-first`: Name the observable result and how to get it before editing
- `plan-reproduce-bug-first`: No repro, no fix you can verify

### 2. Exercise (CRITICAL)

- `exercise-compile-is-not-proof`: Build, types, lint are preconditions; run the behaviour
- `exercise-verify-the-ask`: The user's exact case, not a nearby proxy
- `exercise-fail-then-pass-test`: A test that fails without the change
- `exercise-run-the-real-path`: CLI, endpoint, page: input to output, end to end

### 3. Check (HIGH)

- `check-read-the-output`: Exit code and silence are not success; read the result
- `check-run-related-tests`: Scoped existing tests for regressions
- `check-widen-in-stages`: Narrowest check first; widen only after it passes
- `check-failures-first-quiet-output`: Failed tests first, stop early, read only failures
- `check-fix-root-not-symptom`: No swallowed errors, skipped tests, or loosened asserts
- `check-delegated-work-directly`: Inspect the diff and behaviour, not the summary

### 4. Report (HIGH)

- `report-verified-and-not`: What was checked and how; what was not and why
- `report-no-should-work`: Evidence or "not verified"; quote failures and flakes
- `report-handoff-steps`: When you cannot check here, give exact steps

## How to Use

Read individual rule files for the full rule and examples:

```
rules/exercise-compile-is-not-proof.md
```

Section metadata lives in `rules/_sections.md`; new rules start from `rules/_template.md`. A check that hung is reported as not verified: see `escape-stuck-tasks` (`finish-report-the-hang`).
