---
title: Stagger Only a First Impression
impact: MEDIUM
impactDescription: sequence guides the eye once instead of delaying content daily
tags: build, stagger, entrance
---

## Stagger Only a First Impression

**Impact: MEDIUM (sequence guides the eye once instead of delaying content daily)**

Stagger when order carries meaning and the screen is seen rarely: a hero, an onboarding step, a success screen.

- Split into a few chunks (title, text, actions), 40–80 ms apart
- Cap the whole sequence near 300 ms, whatever the item count
- Move 8–12 px with a fade
- Everything stays clickable from the first frame

Do not stagger lists, tables, or dashboards, and do not fade in every section on scroll: fast scrollers meet blank space. Put the hidden state in the `from` keyframe, so content still shows if the animation never runs.
