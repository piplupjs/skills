---
title: Group With Space Before Lines
impact: HIGH
impactDescription: relationships are visible without boxes around everything
tags: layout, spacing, grouping, alignment
---

## Group With Space Before Lines

**Impact: HIGH (relationships are visible without boxes around everything)**

Separate groups with space first, a background tint second, and a line only when space cannot do it.

- The gap between groups is at least twice the gap inside one: 8 px inside, 16 px or more between
- A heading sits closer to its own content than to the section above
- Put everything on a few shared edges; one stray indent is visible
- Use the project's spacing steps, not one-off values such as `mt-[13px]`

**Incorrect (even gaps, so nothing groups):**

```tsx
<div className="space-y-4 divide-y">
  <h3>Email</h3>
  <p>Where we send receipts</p>
  <h3>Phone</h3>
  <p>For delivery updates</p>
</div>
```

**Correct:**

```tsx
<div className="space-y-6">
  <div className="space-y-1">
    <h3>Email</h3>
    <p>Where we send receipts</p>
  </div>

  <div className="space-y-1">
    <h3>Phone</h3>
    <p>For delivery updates</p>
  </div>
</div>
```
