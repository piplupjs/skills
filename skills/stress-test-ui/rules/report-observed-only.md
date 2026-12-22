---
title: Report What You Saw
impact: HIGH
impactDescription: a predicted break that never happens costs trust in the real ones
tags: report, evidence
---

## Report What You Saw

**Impact: HIGH (a predicted break that never happens costs trust in the real ones)**

One row per root cause, worst first:

| Severity | Input | What happened | Cause and fix |
|----------|-------|---------------|---------------|
| Broken | 58-character email at 320 px | Menu button pushed off screen | `UserRow.tsx:24`: `min-w-0` on the text column |
| Ugly | `projects: 1` | "1 projects" | `UserRow.tsx:31`: plural rule |
| Fragile | Name | No length limit in form or schema | Add the same limit to both |

- **Broken**: content or an action is lost, or wrong data is shown. **Ugly**: usable but visibly wrong. **Fragile**: one realistic step from breaking. Inside a `review-ui` pass, use its scale and format instead.
- "Overflows the card by about 40 px", not "spacing feels tight".
- Mark anything you worked out from CSS without rendering as *inferred*, and list what you could not check.
- Say what held up. "Nothing broke" is a valid result; do not pad it with preferences.
