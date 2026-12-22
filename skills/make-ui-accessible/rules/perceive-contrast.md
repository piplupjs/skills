---
title: Measure the Pair That Renders
impact: HIGH
impactDescription: muted text that looked fine on your screen is readable on theirs
tags: perceive, contrast, dark-mode
---

## Measure the Pair That Renders

**Impact: HIGH (muted text that looked fine on your screen is readable on theirs)**

Measure text against the surface directly behind it, not the page background. The minimums are 4.5:1 for text, and 3:1 for large text, control edges, and meaningful icons.

Check the pairs that usually fail:

- muted text on a tinted card
- placeholder text, and white text on a mid-tone brand button
- mid-tone status text on white: Tailwind's `text-red-500` is about 3.8:1 and fails; `text-red-600` passes
- text over images or gradients: measure the worst spot, or add a scrim
- colors with opacity: measure the result, not the token
- all of these again in dark mode, on hover, and when selected

Disabled controls and logos are exempt. To fix a pair, change lightness first and keep the hue. Fix the token when it fails everywhere, and tell the user before changing a brand color.

Reference: [Understanding 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
