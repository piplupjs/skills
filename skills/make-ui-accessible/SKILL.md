---
name: make-ui-accessible
description: Builds and fixes web UI so it works by keyboard, screen reader, touch and zoom, tied to WCAG 2.2 AA criteria - native elements, focus, dialogs, accessible names, forms, contrast, target size and announcements. Use when building any interactive component, form, dialog or menu, or when the user says "accessibility", "a11y", "WCAG", "keyboard navigation", "screen reader", "focus trap", "aria", or "contrast".
when_to_use: |
  - Building or changing a button, link, form, dialog, menu, tabs, combobox, toast, or drag interaction
  - User asks for an accessibility check, WCAG compliance, or a fix for an axe or Lighthouse finding
  - Writing `role`, `aria-*`, `tabIndex`, `outline-none`, or `onClick` on a non-button
  - Something cannot be reached, seen, or operated by keyboard, touch, or at high zoom
  - Do NOT use for: visual taste (polish-ui), motion design (animate-ui), native mobile apps, or legal conformance statements
license: MIT
metadata:
  author: piplupjs
  version: "1.0.1"
---

# Make UI Accessible

Use the platform's own element, and most of the work is done. ARIA describes behaviour; it never adds it. A finding names a WCAG 2.2 A or AA criterion, or a task someone cannot finish; anything else is a suggestion. Not for visual taste, native apps, or legal statements.

## Workflow

1. **Element**: choose the native element or the project's accessible primitive before writing ARIA (`semantic-*`).
2. **Keyboard walk**: put the mouse away and finish the flow with Tab, Shift+Tab, Enter, Space, Escape, and arrows (`keyboard-*`).
3. **Name walk**: every control has a name, a role, and its state; read them in the browser's accessibility tree (`semantic-accessible-names`).
4. **Forms**: labels, errors, pending state (`form-*`).
5. **See and touch**: contrast, color, zoom, target size (`perceive-*`).
6. **Report**: finding, criterion, fix. An automated scan with no errors is not a pass; list what you did not test, such as a real screen reader.

## Thresholds

| Check | Minimum | Criterion |
|-------|---------|-----------|
| Text contrast | 4.5:1 | 1.4.3 |
| Large text (24 px, or 18.66 px bold) | 3:1 | 1.4.3 |
| Control edges, states, meaningful icons | 3:1 | 1.4.11 |
| Target size | 24 × 24 px, or enough spacing; aim for 44 on touch | 2.5.8 |
| Text resize | 200% with nothing lost | 1.4.4 |
| Reflow | 320 px wide, no sideways scroll | 1.4.10 |

## Example

**Before (mouse only, no name, no role):**

```tsx
<div className="icon" onClick={onClose}><XIcon /></div>
```

**After:**

```tsx
<button type="button" aria-label="Close" onClick={onClose}>
  <XIcon aria-hidden="true" />
</button>
```

## Anchor

The project's instruction file loads in every session; a skill loads only when its description triggers. After applying this skill, if that file (AGENTS.md, CLAUDE.md, or the file it points to) does not mention it, ask the user once whether to add the line below under the section that fits. Add it only on a yes; after a no, do not ask again this session.

```markdown
- **Accessibility**: use the `make-ui-accessible` skill when building or changing an interactive component or form; every action works by keyboard and every control has a name.
```

## Quick Reference

### 1. Semantic (CRITICAL)

- `semantic-native-first`: `button`, `a`, `dialog`, `label` before any role
- `semantic-accessible-names`: Icon buttons, images, and links make sense read aloud

### 2. Keyboard (CRITICAL)

- `keyboard-visible-focus`: A ring at every stop, never under a sticky header
- `keyboard-dialog-focus`: Focus goes in, stays in, and comes back
- `keyboard-composite-widgets`: One Tab stop per widget, arrows inside

### 3. Form (HIGH)

- `form-labels-and-errors`: Visible labels; errors tied to their field
- `form-submit-and-pending`: Submit stays enabled; pending keeps focus

### 4. Perceive (HIGH)

- `perceive-contrast`: Measure the rendered pair in both themes
- `perceive-more-than-color`: Status has text or an icon too
- `perceive-zoom-and-targets`: Reflow at 320 px, tappable targets
- `perceive-announce-changes`: Live regions for updates out of focus

## How to Use

Read `rules/<name>.md` for the full rule and examples. Sections are defined in `rules/_sections.md`; new rules start from `rules/_template.md`.
