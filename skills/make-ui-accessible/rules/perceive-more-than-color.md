---
title: Never Let Color Carry the Meaning Alone
impact: HIGH
impactDescription: about 1 in 12 men cannot rely on red versus green
tags: perceive, color, status
---

## Never Let Color Carry the Meaning Alone

**Impact: HIGH (about 1 in 12 men cannot rely on red versus green)**

Pair every color signal with text, an icon, or a shape (1.4.1).

| Signal | Add |
|--------|-----|
| Status dot | The word: "Failed" |
| Red input border | The error message |
| Link inside a paragraph | An underline |
| Chart series | Direct labels or different markers |
| Selected row or tab | A check, bar, or weight, plus `aria-selected` or `aria-current` |

**Incorrect:**

```tsx
<span className="size-2 rounded-full bg-red-500" />
```

**Correct:**

```tsx
<span className="inline-flex items-center gap-1.5">
  <span aria-hidden="true" className="size-2 rounded-full bg-destructive" />
  Failed
</span>
```
