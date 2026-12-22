---
title: Stable Digits and Deliberate Line Breaks
impact: MEDIUM
impactDescription: columns line up, timers stop jittering, and headings lose their orphans
tags: type, tabular-nums, text-wrap, intl
---

## Stable Digits and Deliberate Line Breaks

**Impact: MEDIUM (columns line up, timers stop jittering, and headings lose their orphans)**

- `font-variant-numeric: tabular-nums` on table columns, prices, timers, and counters. Right-align columns people compare.
- Format through `Intl` (`NumberFormat`, `DateTimeFormat`, `PluralRules`) with the user's locale. Never render a raw `1284` or "1 members".
- `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs.
- `white-space: nowrap` on badges, dates, and short labels that look broken on two lines.
- Relative time turns into a date once it stops helping: "3 min ago", but "12 Jan 2026", not "340 days ago".

**Incorrect:**

```tsx
<td>{total}</td>
<span>{count} members</span>
```

**Correct:**

```tsx
<td className="text-right tabular-nums">{money.format(total)}</td>
<span>{t("members", { count })}</span>
```

Reference: [MDN: text-wrap](https://developer.mozilla.org/en-US/docs/Web/CSS/text-wrap)
