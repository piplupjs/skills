---
title: Slow, Failed, Out of Order, and Double-Clicked
impact: HIGH
impactDescription: finds duplicate orders and stale results before users do
tags: time, network, race, interrupt
---

## Slow, Failed, Out of Order, and Double-Clicked

**Impact: HIGH (finds duplicate orders and stale results before users do)**

| Do | Expect |
|----|--------|
| Delay the request 3 s | A loading state within the layout, and the page still usable |
| Fail it (500, offline) | A message with retry; typed input kept |
| Fail one of several requests | The rest still render |
| Type a query, then change it quickly | Results for the last query, even if an earlier one returns later |
| Double-click submit | One record |
| Press Back or close mid-save | No crash, and a warning if work would be lost |
| Open, close, open fast | Ends in the state of the last click (`animate-ui`) |
| Return after the session expired | A sign-in that comes back here |

Use a local or test environment, with mocks for anything that sends email, charges money, or deletes.
