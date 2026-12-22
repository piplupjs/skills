---
title: List the Decisions, Then Stop
impact: MEDIUM
impactDescription: the user chooses how text gives way, and the fixture stays as a guard
tags: report, fixes, cleanup
---

## List the Decisions, Then Stop

**Impact: MEDIUM (the user chooses how text gives way, and the fixture stays as a guard)**

Some breaks have more than one right answer: wrap or truncate, hide the empty role or show "No role", paginate or virtualize. List those with your recommendation and let the user choose. Fix the rest only if fixing was part of the request.

After a fix:

1. Run every case again, including the demo data; one fix often breaks another state.
2. Keep the worst-case fixture as a story or test.
3. Remove the temporary route and switch, then search for their names to confirm nothing imports them.
