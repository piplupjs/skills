---
title: Choose Wrap, Truncate, or Clamp per Field
impact: HIGH
impactDescription: text gives way in the place that costs the reader least
tags: box, truncate, line-clamp, flex
---

## Choose Wrap, Truncate, or Clamp per Field

**Impact: HIGH (text gives way in the place that costs the reader least)**

| Text | Do |
|------|----|
| Names and titles people identify things by | Wrap |
| Secondary detail: role, preview | Truncate at the end |
| File names, paths, hashes that differ at the end | Truncate in the middle |
| Card descriptions | Clamp to 2–3 lines |
| Amounts, dates, anything compared | Never truncate; give it the room |

Truncated text needs a way to the full value that works by keyboard and touch: a detail view, or an expander. A `title` attribute alone does not.

`truncate` fails when the text sits inside a flex child that will not shrink: the wrapper grows to fit the text, so there is nothing to cut. Put `min-w-0` on the wrapper:

**Incorrect:**

```tsx
<div className="flex gap-3">
  <Avatar />
  <div>
    <p className="truncate">{email}</p>
  </div>
  <MenuButton />
</div>
```

**Correct:**

```tsx
<div className="flex gap-3">
  <Avatar className="shrink-0" />
  <div className="min-w-0 flex-1">
    <p className="truncate">{email}</p>
  </div>
  <MenuButton className="shrink-0" />
</div>
```
