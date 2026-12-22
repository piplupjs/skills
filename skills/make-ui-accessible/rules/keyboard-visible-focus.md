---
title: Show Where the Focus Is
impact: CRITICAL
impactDescription: without a ring, keyboard users cannot tell what Enter will do
tags: keyboard, focus-visible, outline
---

## Show Where the Focus Is

**Impact: CRITICAL (without a ring, keyboard users cannot tell what Enter will do)**

Style `:focus-visible`. Never remove an outline without a replacement that has 3:1 contrast against what surrounds it (2.4.7, 1.4.11).

**Incorrect:**

```css
button:focus { outline: none; }
```

**Correct:**

```css
:focus-visible {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}
```

- Prefer `outline` to a `box-shadow` ring: forced-colors mode removes shadows.
- A sticky header must not cover the focused element (2.4.11). Set `scroll-padding-top` to its height.
- Focus order follows the DOM. Do not reorder visually with `order` or `row-reverse`, and never use a positive `tabIndex`.
- A scroll area with nothing focusable inside needs `tabIndex={0}`, a role, and a name, so arrow keys can scroll it.
- Start the page with a "Skip to content" link when navigation comes first.
