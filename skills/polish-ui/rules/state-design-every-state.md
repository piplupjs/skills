---
title: Design the States Nobody Mocked Up
impact: HIGH
impactDescription: the first-run, slow, and failing screens are the ones new users meet
tags: state, loading, empty, error
---

## Design the States Nobody Mocked Up

**Impact: HIGH (the first-run, slow, and failing screens are the ones new users meet)**

For each component that shows data or takes input, check which of these exist in the code, and that each one looks intended:

| State | Must have |
|-------|-----------|
| Loading | A skeleton with the real layout's shape and size; nothing at all for waits under about 300 ms |
| Empty, first use | What belongs here and one action to add it |
| Empty, filtered | The filter named, and a way to clear it |
| Error | What failed and a way to retry, in place, keeping the user's input |
| Partial | Missing optional fields leave no stray dash or gap |
| Disabled | Looks unavailable, with the reason nearby |
| Selected, focused, pressed | Distinct from hover |

Do not add a branch for a state the code can never reach.
