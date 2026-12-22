---
title: The More Often It Is Seen, the Less It Moves
impact: CRITICAL
impactDescription: a 200 ms animation seen 200 times a day is a delay, not a delight
tags: gate, frequency, keyboard
---

## The More Often It Is Seen, the Less It Moves

**Impact: CRITICAL (a 200 ms animation seen 200 times a day is a delay, not a delight)**

Place the element in a row before writing any motion:

| Seen | Examples | Motion |
|------|----------|--------|
| All day, or from the keyboard | Command palette, shortcuts, arrow-key selection, tab panels, typing | None |
| Many times a day | Row hover, toggles, context menus | Color or opacity, 150 ms at most |
| Occasionally | Dialogs, drawers, toasts, settings menus | The standard values |
| Once or rarely | Onboarding, first success, marketing hero | Room for something expressive |

A keyboard action is never animated: the user has already moved on. If the request lands in the first row, say so and offer the instant version.

**Incorrect (palette opened by a shortcut):**

```tsx
<CommandPalette className="animate-in fade-in zoom-in-95 duration-300" />
```

**Correct (there on the next frame):**

```tsx
<CommandPalette />
```
