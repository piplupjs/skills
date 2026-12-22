---
title: Announce What Changes Away From Focus
impact: MEDIUM
impactDescription: screen reader users learn that the save worked
tags: perceive, aria-live, toast
---

## Announce What Changes Away From Focus

**Impact: MEDIUM (screen reader users learn that the save worked)**

| Change | Mechanism |
|--------|-----------|
| Error on a field | `aria-describedby` on that field |
| "Saved", result counts, finished upload | `role="status"` |
| Urgent failure not tied to a field | `role="alert"` |
| A new page or dialog | Move focus; no live region |

The region must exist before its text changes; one mounted together with its message is often not read.

**Incorrect:**

```tsx
{message && <div role="status">{message}</div>}
```

**Correct:**

```tsx
<div role="status">{message}</div>
```

- A toast with an action or an error stays until dismissed.
- Anything that moves for more than 5 seconds beside other content needs a pause control (2.2.2).
- Do not announce every keystroke or progress tick.
