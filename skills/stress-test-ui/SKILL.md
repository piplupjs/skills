---
name: stress-test-ui
description: Breaks a UI on purpose with realistic worst-case data, narrow and wide containers, slow or failed requests and fast repeated input, then reports what visibly broke with the cause and fix. Use when a component or screen looks right with demo data, before shipping UI, or when the user says "try to break it", "edge cases", "what if the name is long", "stress test", "the page jumps while loading", "layout shift", "CLS", or "empty state".
when_to_use: |
  - A component or screen looks finished but has only been seen with friendly demo data
  - User asks for edge cases, worst case, long names, zero items, or "try to break this"
  - Content jumps while loading, or buttons move as someone clicks them
  - Before shipping a list, table, card, form, or anything that shows user or API text
  - Do NOT use for: load testing servers, security testing, logic unit tests, or judging visual taste (polish-ui)
license: MIT
metadata:
  author: piplupjs
  version: "1.0.0"
---

# Stress Test UI

Demo data is chosen to look good. Real data has a 40-character surname, no avatar, one item, and a slow connection. Feed the component the worst that can really happen, watch what breaks, and report it with a cause. Not for server load, security, or taste.

## Workflow

1. **Map**: list every value the component renders, its source, its limit in the schema, and whether it can be missing. "No limit found" is a finding.
2. **Pick**: keep only the cases that can reach this component; name the ones you dropped and why.
3. **Feed**: add a worst-case fixture where the demo data enters; never edit the component to force a break (`data-swap-at-the-boundary`).
4. **Look**: at its real width, then 320 px, very wide, 200% zoom, and dark mode or RTL if supported (`box-*`).
5. **Disturb**: slow the network, fail the request, click fast (`time-*`).
6. **Report**: only what you saw, worst first, and stop before fixing unless asked (`report-*`).

## Break Signatures

| You see | Usual cause | Fix |
|---------|-------------|-----|
| Text pushes the row past its box | Flex or grid child will not shrink | `min-width: 0`, `minmax(0, 1fr)` |
| Squashed avatar or icon | Fixed item shrinks | `flex-shrink: 0` |
| Long URL or email escapes | No break point | `overflow-wrap: anywhere` |
| Menu button off screen | Middle content took the room | Shrink the middle, fix the end |
| Clipped text at zoom | Fixed `height` | `min-height` |
| "1 members", `NaN`, `undefined` | Raw value rendered | `Intl`, plural rules, null check |
| Content jumps after load | No space reserved | Set the size first (`time-layout-shift`) |

## Example

**Before (hides every problem):**

```ts
const user = { name: "Jane Doe", email: "jane@acme.com", role: "Admin", projects: 12 };
```

**After (each row breaks something different):**

```ts
const worstCase = [
  { name: "Aleksandra Wiśniewska-Kowalczyk", email: "a.wisniewska-kowalczyk@research.northwind-holdings.example", role: null, projects: 1 },
  { name: "Jo", email: "j@x.example", role: "Regional Compliance and Vendor Onboarding Manager", projects: 0 },
  { name: "محمد عبد الرحمن", email: "m.rahman@acme.example", role: "Admin", projects: 128430 },
];
```

## Anchor

The project's instruction file loads in every session; a skill loads only when its description triggers. After applying this skill, if that file (AGENTS.md, CLAUDE.md, or the file it points to) does not mention it, ask the user once whether to add the line below under the section that fits. Add it only on a yes; after a no, do not ask again this session.

```markdown
- **UI edge cases**: before calling a screen done, use the `stress-test-ui` skill: worst-case data, 320 px, a slow load, and zero, one and many items.
```

## Quick Reference

### 1. Data (CRITICAL)

- `data-realistic-worst-case`: Plausible or schema limit, never "aaaa…"
- `data-zero-one-many`: Counts and missing values break more than length
- `data-swap-at-the-boundary`: Change the fixture, not the component

### 2. Box (HIGH)

- `box-widths-and-zoom`: Container widths, not just device widths
- `box-wrap-truncate-or-clamp`: Decide per field; never hide numbers

### 3. Time (HIGH)

- `time-layout-shift`: Reserve the space; never mask the jump
- `time-slow-failed-and-fast`: Slow, failed, out of order, double-clicked

### 4. Report (HIGH)

- `report-observed-only`: Seen, inferred, and not checked are different
- `report-then-ask`: List decisions, keep the fixture, remove the toggle

## How to Use

Read `rules/<name>.md` for the full rule and examples. Sections are defined in `rules/_sections.md`; new rules start from `rules/_template.md`.
