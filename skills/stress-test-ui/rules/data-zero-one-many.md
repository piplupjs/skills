---
title: Test Zero, One, Many, and Missing
impact: CRITICAL
impactDescription: the empty and single cases ship broken more often than the long ones
tags: data, empty, plural, null
---

## Test Zero, One, Many, and Missing

**Impact: CRITICAL (the empty and single cases ship broken more often than the long ones)**

- **Zero**: is there an empty state, and does the "no results" version differ from first use?
- **One**: the grid, the plural, and "select all" with a single item.
- **Many**: ten times the usual count. Does it paginate or virtualize, and does scrolling stay smooth?
- **Exactly the limit**: page size and page size + 1.
- **Missing**: every optional field null at once. No stray dash, empty line, "undefined", or broken image.

**Incorrect:**

```tsx
<p>{user.role} · {count} projects</p>
```

**Correct:**

```tsx
<p>{[user.role, t("projects", { count })].filter(Boolean).join(" · ")}</p>
```
