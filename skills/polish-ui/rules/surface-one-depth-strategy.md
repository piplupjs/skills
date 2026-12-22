---
title: Pick One Way to Show Depth
impact: MEDIUM
impactDescription: surfaces read as one system instead of a mix of borders and heavy shadows
tags: surface, shadow, border, dark-mode
---

## Pick One Way to Show Depth

**Impact: MEDIUM (surfaces read as one system instead of a mix of borders and heavy shadows)**

Decide how the product shows that one surface sits above another, then use it everywhere:

- **Borders only**: dense tools; lines at low contrast
- **Soft shadows**: a thin ring plus one or two faint, low layers
- **Tint**: each level slightly lighter or darker than the one below

Borders still belong on inputs, tables, and dividers, where they show structure rather than height.

- In dark mode shadows barely show. Raise a surface by making it lighter, or give it a faint light ring.
- Use transparent black or white for rings and image outlines, so they work on any background.
- Shadows vanish in forced-colors mode: keep `border: 1px solid transparent` under a shadow-only edge.
- Reuse the project's shadow tokens; do not write a new `box-shadow` per component.
