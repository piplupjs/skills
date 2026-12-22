---
title: Ease Out and Keep It Short
impact: HIGH
impactDescription: a fast start makes the same duration feel quicker
tags: build, easing, duration, tokens
---

## Ease Out and Keep It Short

**Impact: HIGH (a fast start makes the same duration feel quicker)**

| Motion | Curve |
|--------|-------|
| Entering, leaving, responding to a press | `ease-out`, or `cubic-bezier(0.22, 1, 0.36, 1)` for more snap |
| Moving from one place to another on screen | `ease-in-out` |
| Color or opacity on hover | `ease` or `ease-out` |
| Spinner, marquee, progress | `linear` |
| Drag, sheet, anything thrown | Spring without bounce |

Never `ease-in`: it delays the moment the user is watching. Bounce only where the user threw something.

Stay under 300 ms for product UI; drawers and sheets may reach 400 ms because they travel further. Bigger element, longer time; smaller element, larger relative scale change.

Put the values in tokens once two components share them:

```css
:root {
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --duration-fast: 150ms;
  --duration-base: 200ms;
  --duration-slow: 320ms;
}
```
