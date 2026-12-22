---
title: One Tab Stop per Widget, Arrows Inside
impact: HIGH
impactDescription: people tab past a 30-item menu in one press
tags: keyboard, tabs, menu, roving-tabindex, drag
---

## One Tab Stop per Widget, Arrows Inside

**Impact: HIGH (people tab past a 30-item menu in one press)**

| Widget | Keys |
|--------|------|
| Tabs, radio group, toolbar | Tab enters and leaves; arrows move; Home and End jump |
| Menu | Enter, Space, or Down opens it; arrows move; Escape closes and returns to the button |
| Combobox | Focus stays in the input; arrows move the option; Enter picks; Escape closes |
| Accordion | Each header is a button; Enter and Space toggle |

If you build one by hand, only the active item has `tabIndex={0}` and the rest have `-1`; a combobox uses `aria-activedescendant` instead. Escape closes only the topmost layer.

Anything done by dragging also needs a way without dragging (2.5.7), such as a "Move to…" menu item.

Reference: [ARIA Authoring Practices: patterns](https://www.w3.org/WAI/ARIA/apg/patterns/)
