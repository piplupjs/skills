---
title: Use the Cheapest Tool That Works
impact: HIGH
impactDescription: no library, bundle, or JS frame loop for a fade
tags: build, css, motion-library
---

## Use the Cheapest Tool That Works

**Impact: HIGH (no library, bundle, or JS frame loop for a fade)**

Stop at the first row that fits:

| Need | Tool |
|------|------|
| Hover, press, open/closed state | CSS transition |
| Entrance on mount or from `display: none` | `@starting-style` with `transition-behavior: allow-discrete` |
| A fixed loop or one-time sequence | CSS `@keyframes` |
| Values computed in JS, no library | `element.animate()` |
| Gestures, shared layout, exit of unmounted React nodes | The project's motion library |

CSS transitions on `transform` and `opacity` keep running while the main thread is busy; JS frame loops drop frames. Use the library already installed, and ask before adding one. For a whole component (toast, drawer, menu) use the project's primitive instead of animating a hand-made `div`.
