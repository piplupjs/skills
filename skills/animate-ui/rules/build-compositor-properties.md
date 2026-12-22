---
title: Animate Transform and Opacity by Name
impact: HIGH
impactDescription: skips layout on every frame and stops unrelated properties from animating
tags: build, performance, transition-all
---

## Animate Transform and Opacity by Name

**Impact: HIGH (skips layout on every frame and stops unrelated properties from animating)**

Move with `transform` (or `translate`, `scale`, `rotate`) and fade with `opacity`. `width`, `height`, `top`, `left`, `margin`, and `padding` re-run layout every frame. Small color changes on hover are fine.

Never `transition: all`: it animates whatever changes later, including every color on a theme switch.

**Incorrect:**

```css
.card { transition: all 300ms; }
.card:hover { top: -4px; }
```

**Correct:**

```css
.card { transition: translate 150ms ease-out; }
.card:hover { translate: 0 -4px; }
```

- **Expanding height** is the exception. Animate `grid-template-rows` from `0fr` to `1fr` around an `overflow: hidden` child, and skip it for content that changes on every keystroke.
- **`will-change`** only after you see a first-frame stutter, on the one property that moves.
- **Blur**: keep animated `filter: blur()` small, and never animate `backdrop-filter` on a large surface.
