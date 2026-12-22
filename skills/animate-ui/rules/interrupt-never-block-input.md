---
title: Never Make the User Wait for Motion
impact: HIGH
impactDescription: clicks land immediately instead of being swallowed for 300 ms
tags: interrupt, input, overlay, state
---

## Never Make the User Wait for Motion

**Impact: HIGH (clicks land immediately instead of being swallowed for 300 ms)**

State changes on the click; the animation only shows it. Never disable a control, ignore a click, or queue it until motion ends.

| Symptom | Cause | Fix |
|---------|-------|-----|
| Clicks ignored mid-animation | `if (isAnimating) return` | Delete the guard and make it retarget |
| Page dead after a dialog closes | Overlay still catches clicks while fading | `pointer-events: none` when closing starts |
| New content waits for the old | `AnimatePresence mode="wait"` | `mode="popLayout"`, so both move together |
| Item vanishes or sticks after fast toggles | A stale timeout or end event | Cancel it on every change; recheck state before unmounting |

**Incorrect:**

```tsx
function toggle() {
  if (isAnimating) return;

  setOpen(!open);
}
```

**Correct:**

```tsx
function toggle() {
  setOpen((current) => !current);
}
```
