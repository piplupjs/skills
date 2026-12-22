---
title: Match Nested Corners and Center by Eye
impact: MEDIUM
impactDescription: removes the slightly-off look people notice but cannot name
tags: surface, radius, icons, alignment
---

## Match Nested Corners and Center by Eye

**Impact: MEDIUM (removes the slightly-off look people notice but cannot name)**

**Corners.** When a rounded box sits inside another with a small even gap, outer radius = inner radius + padding. Past about 24 px of padding the two read as separate; use normal tokens.

**Incorrect:**

```tsx
<div className="rounded-xl p-2">
  <img className="rounded-xl" />
</div>
```

**Correct (12 px outer, 8 px padding, 4 px inner):**

```tsx
<div className="rounded-[12px] p-[8px]">
  <img className="rounded-[4px]" />
</div>
```

Prefer the radius tokens that come out to those values; their sizes differ between Tailwind versions and themes.

**Icons.**

- One icon set per product, with a stroke that matches the weight of the text beside it
- `currentColor`, so hover, disabled, and dark mode come for free
- Geometric centering can look wrong: nudge a play triangle toward its point, and give the icon side of a button about 2 px less padding
- `flex-shrink: 0` on icons and avatars, so a tight row does not squash them
