---
title: Reserve the Space Before Content Arrives
impact: HIGH
impactDescription: stops the wrong button from sliding under a thumb
tags: time, cls, skeleton, fonts
---

## Reserve the Space Before Content Arrives

**Impact: HIGH (stops the wrong button from sliding under a thumb)**

You rarely see shifts: your cache is warm and your API is local. Load with the cache off and the network at "Slow 4G", at a phone and a desktop width. Record what moves:

```js
new PerformanceObserver((list) => {
  for (const shift of list.getEntries()) {
    console.log(shift.value.toFixed(3), shift.hadRecentInput, shift.sources.map((s) => s.node));
  }
}).observe({ type: "layout-shift", buffered: true });
```

| What moved | Fix |
|------------|-----|
| Content below an image or embed | `width` and `height`, or `aspect-ratio` |
| Everything, when the font arrives | A fallback font with `size-adjust` |
| The list, when data replaces the skeleton | A skeleton with the real row height |
| The page, when a banner appears | Reserve its slot, or overlay it |
| A button, when its label becomes "Saving…" | Keep the width of the longer label |
| Neighbours of a changing number | `tabular-nums` and a `min-width` |
| The page, when a dialog opens | `scrollbar-gutter: stable` |

Fix the cause. Fading in, hiding the page, or delaying the render only hides it. Movement the user just asked for, such as opening an accordion, is not a shift. Afterwards, repeat the same load and compare.

Reference: [web.dev: Cumulative Layout Shift](https://web.dev/articles/cls)
