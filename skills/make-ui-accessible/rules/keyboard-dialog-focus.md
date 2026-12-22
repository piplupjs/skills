---
title: Focus Goes In, Stays In, Comes Back
impact: CRITICAL
impactDescription: keyboard users do not get lost behind an overlay
tags: keyboard, dialog, focus-trap, inert
---

## Focus Goes In, Stays In, Comes Back

**Impact: CRITICAL (keyboard users do not get lost behind an overlay)**

For every dialog, drawer, and full-screen menu:

1. On open, focus moves inside: the first field, or the least destructive button when confirming a deletion.
2. While open, the page behind cannot be reached.
3. Escape closes it.
4. On close, focus returns to the trigger, or to a sensible neighbour if the trigger is gone.

`<dialog>` with `showModal()` handles 2 to 4 and focuses the first focusable element; put `autofocus` on a better one when needed. The project's dialog primitive usually does the same. It still needs a name:

```tsx
<dialog ref={dialogRef} aria-labelledby="delete-title">
  <h2 id="delete-title">Delete "Atlas"?</h2>
</dialog>
```

A hand-built overlay needs `role="dialog"`, `aria-modal="true"`, and `inert` on everything behind it. Render it outside the inert container, or it disables itself.

Client-side navigation has the same problem: set the new `document.title` and focus the new page's heading (`tabIndex={-1}`), unless the router already does.
