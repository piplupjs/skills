---
name: polish-ui
description: Fixes the small visual details that separate a finished interface from a generated one - type, numbers, spacing, radius, shadows, color roles, missing states and interface copy - using the project's own tokens. Use when a UI works but looks rough, before showing or shipping a screen, or when the user says "polish this", "clean up the UI", "it looks off", "looks AI-generated", "deslop", "fix the spacing", or "make it feel finished".
when_to_use: |
  - A screen or component works and now needs a finishing pass
  - User says it looks "off", "cheap", "generic", "cramped", or "AI-generated"
  - Fixing hierarchy, spacing, alignment, radius, shadows, icons, muted text, or number formatting
  - Writing or fixing button labels, errors, empty states, or confirmations
  - Do NOT use for: choosing a design direction or component library (choose-ui-design), motion (animate-ui), accessibility audits (make-ui-accessible), or blank lines in code (code-spacing)
license: MIT
metadata:
  author: piplupjs
  version: "1.0.0"
---

# Polish UI

The structure is right; make the details right. Work from the largest visual problem to the smallest, use the project's existing tokens, and change nothing that is a deliberate convention. Not for choosing a direction, motion, or accessibility audits.

## Workflow

1. **Read**: tokens, component library, `DESIGN.md` if there is one, and two finished screens in the same product. A consistent project convention beats any value here.
2. **Look**: view the screen at its real width. Squint: can you still tell what matters most? If not, start with hierarchy.
3. **Subtract**: remove decoration and generic tells before adding anything (`trim-*`).
4. **Fix**: layout, type, surfaces, color, then states and copy.
5. **Check**: both themes, one narrow width, real content.
6. **Report**: each change as before → after, with the reason; list what you left alone on purpose.

## Defaults

Use only where the project has no value.

| Detail | Value |
|--------|-------|
| Spacing | Multiples of 4 px; gap between groups at least twice the gap inside |
| Body text | 16 px reading, 14 px dense UI, 12 px floor |
| Line height | 1.1–1.25 headings, 1.5 body, unitless |
| Reading width | 60–75 characters |
| Nested radius | Outer = inner + padding |
| Icon stroke | 1.5 px beside regular text, 2 px beside semibold |

## Example

**Before (equal weight, mismatched radius, jumping digits, vague label):**

```tsx
<div className="rounded-xl border p-2 shadow-lg">
  <div className="rounded-xl bg-muted p-4">
    <p className="font-bold">Balance</p>
    <p className="font-bold">{balance}</p>
    <Button>Submit</Button>
  </div>
</div>
```

**After (one focal point, concentric corners, stable digits, named action):**

```tsx
<div className="rounded-xl border p-2">
  <div className="rounded-sm bg-muted p-4">
    <p className="text-sm text-muted-foreground">Balance</p>
    <p className="text-2xl font-semibold tabular-nums">{formatMoney(balance)}</p>
    <Button className="mt-4">Withdraw funds</Button>
  </div>
</div>
```

## Anchor

The project's instruction file loads in every session; a skill loads only when its description triggers. After applying this skill, if that file (AGENTS.md, CLAUDE.md, or the file it points to) does not mention it, ask the user once whether to add the line below under the section that fits. Add it only on a yes; after a no, do not ask again this session.

```markdown
- **UI polish**: after building or changing a screen, use the `polish-ui` skill for a finishing pass on type, spacing, surfaces, states and copy before showing it.
```

## Quick Reference

### 1. Trim (HIGH)

- `trim-generic-tells`: Remove the marks of generated UI

### 2. Layout (HIGH)

- `layout-group-with-space`: Space first, background second, lines last
- `layout-one-primary-action`: One filled button per view; the rest recede

### 3. Type (HIGH)

- `type-hierarchy-and-measure`: Few sizes; weight and color carry rank
- `type-numbers-and-wrapping`: Tabular digits, balanced headings

### 4. Surface (MEDIUM)

- `surface-one-depth-strategy`: Borders or shadows for elevation, not both
- `surface-concentric-and-optical`: Matching corners, icons centered by eye
- `surface-color-has-a-job`: One meaning per color, tokens only

### 5. State (HIGH)

- `state-design-every-state`: Loading, empty, error, disabled, selected
- `state-copy-says-what-happens`: Verb plus object; errors say how to fix

## How to Use

Read `rules/<name>.md` for the full rule and examples. Sections are defined in `rules/_sections.md`; new rules start from `rules/_template.md`.
