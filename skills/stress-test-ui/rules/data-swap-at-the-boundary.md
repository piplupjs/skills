---
title: Change the Data, Not the Component
impact: HIGH
impactDescription: tests what will ship instead of your edit
tags: data, fixtures, harness
---

## Change the Data, Not the Component

**Impact: HIGH (tests what will ship instead of your edit)**

Send the worst case in through the door real data uses, in this order of preference:

1. An existing Storybook story or component test
2. Props, on a temporary route that renders the real component
3. The project's request mock or seeded query cache

Never edit the component's markup or CSS to cause a break. Never write test rows to a shared or production database.

- Put the fixture beside the demo data with the same type, so it fails to compile when the shape changes.
- A small dev-only switch (`?data=worst`) lets the user flip between demo, worst case, empty, and one item. Keep it out of production builds.
- If the fixture does not show up, a cache or a server/client boundary is usually replacing it. Fix that before judging the component.
