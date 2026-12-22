---
title: Every Control Makes Sense Read Aloud
impact: CRITICAL
impactDescription: "button" becomes "Delete invoice 1042, button"
tags: semantic, aria-label, alt, names
---

## Every Control Makes Sense Read Aloud

**Impact: CRITICAL ("button" becomes "Delete invoice 1042, button")**

- **Icon-only button**: `aria-label` names the action ("Close"), not the picture ("X icon"). Hide the icon with `aria-hidden="true"`.
- **Repeated actions**: include the object, so ten "Edit" buttons are distinguishable.
- **Visible text wins**: an `aria-label` must contain the visible label (2.5.3), or voice control cannot find it. With visible text, usually omit it.
- **Images**: `alt=""` for decoration, the meaning for information, the destination or action when the image is a link.
- **Never** put `aria-hidden` on something focusable, or on its ancestor.

**Incorrect:**

```tsx
<button aria-label="trash icon"><TrashIcon /></button>
```

**Correct:**

```tsx
<button type="button" aria-label={`Delete ${invoice.name}`}>
  <TrashIcon aria-hidden="true" />
</button>
```
