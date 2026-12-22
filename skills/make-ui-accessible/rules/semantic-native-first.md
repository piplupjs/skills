---
title: Native Element Before ARIA
impact: CRITICAL
impactDescription: focus, keyboard, and role come for free and stay correct
tags: semantic, html, aria
---

## Native Element Before ARIA

**Impact: CRITICAL (focus, keyboard, and role come for free and stay correct)**

| Need | Use | Not |
|------|-----|-----|
| Do something | `<button type="button">` | `<div onClick>` |
| Go somewhere | `<a href>` | `<button onClick={navigate}>`; it breaks open-in-new-tab |
| Modal | `<dialog>` with `showModal()`, or the project's dialog | A positioned `div` |
| Show and hide | `<details>`, or a button with `aria-expanded` | A clickable heading |
| Pick one or many | Radio or checkbox, styled | A `div` with a check icon |

- For a combobox, menu, or tabs, use the project's primitive library (Radix, Base UI, React Aria) rather than building it by hand.
- Adding `role="button"` adds no keyboard support. If you must use it, you owe focus, Enter, and Space.
- Use one `<main>`, real headings in order, and lists for lists: people navigate by them.
- Remove ARIA that repeats what the element already says.

Reference: [ARIA in HTML](https://www.w3.org/TR/html-aria/)
