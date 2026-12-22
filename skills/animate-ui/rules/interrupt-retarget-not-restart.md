---
title: Turn Around From Where It Is
impact: HIGH
impactDescription: closing a half-open menu reverses it instead of jumping to fully open first
tags: interrupt, transitions, keyframes, springs
---

## Turn Around From Where It Is

**Impact: HIGH (closing a half-open menu reverses it instead of jumping to fully open first)**

Anything a user can toggle must reverse from its current position. CSS transitions and springs do; `@keyframes` always start from the first frame.

- State toggled by a class or attribute → CSS transition
- Mounting from nothing → transition plus `@starting-style`, or the library's starting and ending state attributes
- Drag, swipe, sheets → a spring that picks up the position and speed it has at release
- `@keyframes` → only what cannot be reversed: spinners, marquees, a one-time entrance

**Incorrect (each click replays from zero):**

```css
.panel.open { animation: slide-in 300ms; }
.panel.closed { animation: slide-out 300ms; }
```

**Correct (one property, two states):**

```css
.panel {
  translate: 100% 0;
  transition: translate 220ms cubic-bezier(0.22, 1, 0.36, 1);
}

.panel[data-open] {
  translate: 0 0;
  transition-duration: 320ms;
}
```

Test it: close while opening, open while closing, and toggle five times in a second. It must end in the state of the last click.

Reference: [MDN: @starting-style](https://developer.mozilla.org/en-US/docs/Web/CSS/@starting-style)
