---
title: Squeeze and Stretch the Container
impact: HIGH
impactDescription: catches breaks that device presets miss
tags: box, responsive, zoom, rtl
---

## Squeeze and Stretch the Container

**Impact: HIGH (catches breaks that device presets miss)**

A component does not choose its width. Render it in:

- its real container, such as a 280 px sidebar
- 320 px
- the widest layout, where lines run too long and controls drift apart
- beside a greedy flex sibling
- 200% browser zoom
- `dir="rtl"` and dark mode, if the product supports them

Between two widths that work, drag slowly: awkward breaks sit just above a breakpoint. Look for sideways page scroll with:

```js
document.documentElement.scrollWidth > document.documentElement.clientWidth
```

Common causes: `100vw` (it includes the scrollbar), a `1fr` track holding a table (use `minmax(0, 1fr)`), a fixed `width`, and `100vh` on phones (use `100dvh`).
