---
title: Grow From the Trigger, Leave Smaller
impact: HIGH
impactDescription: the element visibly belongs to what opened it and gets out of the way
tags: build, transform-origin, enter, exit
---

## Grow From the Trigger, Leave Smaller

**Impact: HIGH (the element visibly belongs to what opened it and gets out of the way)**

- **Origin**: a popover, menu, or tooltip scales from the side of its trigger. Radix and Base UI publish it as a CSS variable that follows when the popup flips. A centered dialog keeps the center.
- **Never from `scale(0)`**: start at 0.95 or above with opacity 0.
- **Exit on the same path**: what slid in from the right leaves to the right. Make it shorter and smaller than the enter, because the user has already decided.
- **First render**: a default state does not animate in on page load (`initial={false}` in Motion).

**Incorrect:**

```css
.popover { transform-origin: center; }
.popover[data-state="closed"] { scale: 0; }
```

**Correct (Radix):**

```css
.popover {
  transform-origin: var(--radix-popover-content-transform-origin);
}
```
