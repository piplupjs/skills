---
title: Watch It Slowed Down
impact: MEDIUM
impactDescription: full speed hides jumps, wrong origins, and double fades
tags: guard, verify, devtools
---

## Watch It Slowed Down

**Impact: MEDIUM (full speed hides jumps, wrong origins, and double fades)**

Play each animation at 10% in the browser's Animations panel, then at full speed. Look for:

- a jump on the first or last frame
- growth from the wrong corner
- two elements both half-transparent during a swap
- text or neighbours shifting while it runs

Then reverse it at about a third and two thirds of the way, repeat with reduced motion on, and test gestures on a real phone.

Without a browser, say which values you read from code and mark the feel as not verified.
