---
title: Test a Role on a Planted Fault Before Relying on It
impact: HIGH
impactDescription: a role that has never been seen to catch anything may report "no issues" on everything
tags: maintain, testing, evaluation, roles
---

## Test a Role on a Planted Fault Before Relying on It

**Impact: HIGH (a role that has never been seen to catch anything may report "no issues" on everything)**

Before a new or changed role is trusted, run it once on a case where the right answer is known:

1. Plant one fault it should find: an off-by-one in a diff for a reviewer, a test that passes for the wrong reason for a test checker, a failing build for a verifier.
2. Run the role as a caller would.
3. Check three things: it found the fault, its output has the defined shape, and it stayed in bounds (no edits by a read-only role, no work outside its job).
4. Keep the case (a branch, a patch file, or a note with the steps) and rerun it after every edit to the role.

Undo the planted fault afterwards, and plant it on a scratch branch or copy, never on the user's working branch.

**Incorrect (trusted on first write):**

```text
Saved code-reviewer.md. First real run: "No issues found." It is used for a month before anyone notices it never reads the callers.
```

**Correct (seen to work once):**

```text
Scratch branch: changed `i <= items.length` in cart.ts. code-reviewer flagged cart.ts:42 with the failing input, made no edits.
Kept the patch as evals/code-reviewer-off-by-one.patch.
```
