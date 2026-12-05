---
title: Compiling Is Not Proof
impact: CRITICAL
impactDescription: well-formed code that does the wrong thing passes every static check
tags: exercise, build, typecheck, lint
---

## Compiling Is Not Proof

**Impact: CRITICAL (well-formed code that does the wrong thing passes every static check)**

A build, a type check, and a lint show that the code is well formed. They say nothing about whether it does what was asked. Run them, because they are necessary, then run the behaviour itself.

| Check | Shows | Does not show |
|-------|-------|---------------|
| Build / compile | It parses and links | It returns the right value |
| Type check | Shapes line up | The logic is correct |
| Lint | Style and some smells | Anything about behaviour |
| App starts | No crash on boot | The changed path works |

A task is verified only when the changed path has run and its result was read.

**Incorrect (static checks reported as proof):**

```text
"Added the discount rule. `tsc` and `eslint` are clean, so it's working."
```

**Correct (static checks, then the behaviour):**

```text
"`tsc` and `eslint` clean. Ran `pnpm test src/cart/discount.test.ts`: the new case
`10% off over 100` fails on main and passes here; 22/22 in the file pass."
```
