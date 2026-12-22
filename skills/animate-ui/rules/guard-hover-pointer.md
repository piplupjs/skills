---
title: Hover Effects Only Where Hover Exists
impact: MEDIUM
impactDescription: no stuck highlight after a tap on touch screens
tags: guard, hover, touch
---

## Hover Effects Only Where Hover Exists

**Impact: MEDIUM (no stuck highlight after a tap on touch screens)**

On touch, `:hover` stays applied after a tap and looks like a selected state. Gate hover styling; leave `:active` and `:focus-visible` ungated.

**Incorrect:**

```css
.row:hover { background: var(--muted); }
```

**Correct:**

```css
@media (hover: hover) {
  .row:hover { background: var(--muted); }
}
```

Tailwind 4 gates its `hover:` variant already; Tailwind 3 does not unless `hoverOnlyWhenSupported` is on. Nothing may be reachable by hover alone: show row actions on focus too, and always on touch.
