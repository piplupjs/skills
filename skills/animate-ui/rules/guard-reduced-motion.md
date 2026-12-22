---
title: Replace Movement With a Fade
impact: CRITICAL
impactDescription: large movement can make people with vestibular disorders ill
tags: guard, accessibility, prefers-reduced-motion
---

## Replace Movement With a Fade

**Impact: CRITICAL (large movement can make people with vestibular disorders ill)**

Under `prefers-reduced-motion: reduce`, remove movement, scaling, parallax, and autoplay. Keep short opacity and color changes: they still explain the state. Reduced does not mean none.

Make movement opt-in, so forgetting the guard is safe:

```css
.panel {
  opacity: 0;
  transition: opacity 200ms ease-out;
}

.panel[data-open] { opacity: 1; }

@media (prefers-reduced-motion: no-preference) {
  .panel {
    scale: 0.98;
    transition: opacity 200ms ease-out, scale 200ms ease-out;
  }

  .panel[data-open] { scale: 1; }
}
```

A stylesheet reset does not reach a JS library. In Motion, wrap the app once:

```tsx
<MotionConfig reducedMotion="user">{children}</MotionConfig>
```

Reference: [MDN: prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)
