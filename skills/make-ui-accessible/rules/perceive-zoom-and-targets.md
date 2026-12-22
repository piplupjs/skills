---
title: Survive Zoom and Real Fingers
impact: HIGH
impactDescription: nothing is cut off or untappable on a phone or at 200%
tags: perceive, zoom, reflow, target-size
---

## Survive Zoom and Real Fingers

**Impact: HIGH (nothing is cut off or untappable on a phone or at 200%)**

- At 320 px wide the page scrolls in one direction only (1.4.10). Data tables may scroll inside their own container.
- At 200% text size nothing is clipped (1.4.4): use `min-height`, not a fixed `height`, on boxes that hold text.
- Leave pinch zoom on: no `user-scalable=no` or `maximum-scale=1` in the viewport tag.
- Targets are at least 24 × 24 px or spaced apart (2.5.8). Aim for 44 on touch.

Grow the hit area without growing the icon:

```css
.icon-button { position: relative; }

.icon-button::after {
  content: "";
  position: absolute;
  inset: -10px;
}
```

Extended areas must not overlap a neighbour's. Put a checkbox inside its `<label>`, so the text is part of the target.
