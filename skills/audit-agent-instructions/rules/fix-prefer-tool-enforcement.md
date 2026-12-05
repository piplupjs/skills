---
title: Replace Rules a Tool Could Enforce
impact: HIGH
impactDescription: prose rules depend on the agent noticing them; a check fails every time it is broken
tags: fix, lint, hooks, ci, enforcement
---

## Replace Rules a Tool Could Enforce

**Impact: HIGH (prose rules depend on the agent noticing them; a check fails every time it is broken)**

For each rule, ask whether a mechanism could enforce it: a lint rule, formatter setting, type check, pre-commit or agent hook, script, test, or CI step.

- **A tool already enforces it**: flag it as redundant and propose deleting the prose.
- **A tool could enforce it**: propose the exact check (rule name and config, or the script), and keep the prose until the check exists. Once it does, delete the prose; keeping both means two sources of truth.
- **It needs judgment**: keep it, and make it concrete with the failure it prevents.

Rules that keep being broken despite being written down are the best candidates.

**Incorrect (prose kept next to a check that already enforces it):**

```markdown
- Never import from `src/legacy/`; use `src/core/`.
```

```js
// eslint.config.js already has:
'no-restricted-imports': ['error', { patterns: ['**/legacy/*'] }]
```

**Correct (the prose deleted; the lint error message carries the guidance):**

```js
'no-restricted-imports': ['error', { patterns: [{ group: ['**/legacy/*'], message: 'Use src/core instead.' }] }]
```
