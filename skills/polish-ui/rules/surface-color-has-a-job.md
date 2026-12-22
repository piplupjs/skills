---
title: Give Each Color One Meaning
impact: MEDIUM
impactDescription: color tells people what is clickable, selected, or wrong
tags: surface, color, tokens
---

## Give Each Color One Meaning

**Impact: MEDIUM (color tells people what is clickable, selected, or wrong)**

- The accent means "act here" or "selected". Do not also use it for decoration or headings.
- Red, amber, and green mean status only, always with a label or icon.
- Use neutrals for most of the screen; one accent per view is usually enough.
- Use semantic tokens (`bg-card`, `text-muted-foreground`), never raw hex or palette steps in a component. If a token is missing, add it for both themes.
- Muted text still has to be readable: measure it (`perceive-contrast` in `make-ui-accessible`).

**Incorrect:**

```tsx
<h2 className="text-blue-500">Team</h2>
<a className="text-gray-900">Invite people</a>
```

**Correct:**

```tsx
<h2 className="text-foreground">Team</h2>
<a className="text-primary underline-offset-4 hover:underline">Invite people</a>
```
