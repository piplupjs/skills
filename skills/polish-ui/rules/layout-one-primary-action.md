---
title: One Primary Action per View
impact: HIGH
impactDescription: people find the next step without reading every button
tags: layout, hierarchy, buttons
---

## One Primary Action per View

**Impact: HIGH (people find the next step without reading every button)**

Give a view one filled, accent-colored button. Everything else is outline, ghost, or in a menu. A dialog counts as its own view.

- More than three secondary actions: move the rest into an overflow menu
- Repeated row actions are quiet; ten filled buttons in a table have no primary
- Destructive actions use the danger color only at the point of confirming

**Incorrect:**

```tsx
<Button>Save</Button>
<Button>Duplicate</Button>
<Button>Export</Button>
```

**Correct:**

```tsx
<Button>Save</Button>
<Button variant="outline">Duplicate</Button>
<Button variant="ghost">Export</Button>
```
