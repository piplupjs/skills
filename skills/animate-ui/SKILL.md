---
name: animate-ui
description: Decides whether a UI element should move at all, then builds the motion with fixed values for easing, duration, distance and origin, so it can be interrupted, respects reduced motion, and never slows the user down. Use when adding, fixing, or removing an animation or transition, or when the user says "animate this", "add motion", "make it feel smooth", "the animation feels off", "it feels slow", "too much animation", or "the menu jumps when I click fast".
when_to_use: |
  - Adding a transition, entrance, exit, hover, press, drag, or loading animation
  - Motion feels wrong: "sluggish", "janky", "jumps", "restarts", "clicks are ignored until it finishes"
  - The interface feels slow or over-animated and motion should be cut
  - Writing `transition`, `@keyframes`, `animate-*`, or a Motion / Framer Motion component
  - Do NOT use for: choosing a showcase effect or its source (choose-ui-design), data charts, video, or native mobile animation
license: MIT
metadata:
  author: piplupjs
  version: "1.0.0"
---

# Animate UI

Motion earns its place by explaining a change. First decide whether the element should move; the answer is often no. Then build it from the values below, make it reversible halfway, and check it slowed down. Not for picking showcase effects, charts, video, or native apps.

## Workflow

1. **Gate**: how often is it seen, and what does the motion explain? No answer, no animation (`gate-*`).
2. **Read**: find the project's motion tokens, library, and existing values. They win over the table below; do not add a second system.
3. **Build**: the cheapest tool, compositor properties, the right curve, duration, and origin (`build-*`).
4. **Interrupt**: reverse it halfway, trigger it five times fast (`interrupt-*`).
5. **Guard**: reduced motion and hover gating ship in the same change (`guard-*`).
6. **Report**: the gate result, the values used, and what only a person can judge by feel.

## Starting Values

Use these only where the project has none.

| Element | Enter | From |
|---------|-------|------|
| Press feedback | 100–150 ms | `scale(0.97)` while pressed |
| Tooltip | 125–200 ms | `scale(0.97)`, opacity 0 |
| Dropdown, popover, select | 150–250 ms | `scale(0.96)`, opacity 0, from the trigger |
| Dialog | 200–300 ms | `scale(0.98)`, opacity 0, centered |
| Drawer, sheet | 300–400 ms | off its own edge, `translate(100%)` |

An exit takes about two thirds of its enter. Default curve: `cubic-bezier(0.22, 1, 0.36, 1)`.

## Example

**Before (slow start, animates everything, cannot reverse):**

```css
.menu.open { animation: pop 400ms ease-in; transition: all 400ms; }
```

**After (named properties, fast start, turns around mid-way):**

```css
.menu {
  opacity: 0;
  scale: 0.96;
  transform-origin: top left;
  transition: opacity 130ms ease-out, scale 130ms ease-out;
}

.menu[data-open] {
  opacity: 1;
  scale: 1;
  transition-duration: 200ms;
}
```

## Anchor

The project's instruction file loads in every session; a skill loads only when its description triggers. After applying this skill, if that file (AGENTS.md, CLAUDE.md, or the file it points to) does not mention it, ask the user once whether to add the line below under the section that fits. Add it only on a yes; after a no, do not ask again this session.

```markdown
- **Motion**: use the `animate-ui` skill before adding or changing an animation or transition; nothing animates on a keyboard shortcut or an action repeated all day.
```

## Quick Reference

### 1. Gate (CRITICAL)

- `gate-frequency`: The more often it is seen, the less it moves
- `gate-name-the-purpose`: Feedback, origin, state, or continuity; else skip it
- `gate-remove-safely`: Deleting motion without leaving invisible elements

### 2. Interrupt (HIGH)

- `interrupt-retarget-not-restart`: Transitions or springs, not keyframes, for state
- `interrupt-never-block-input`: No `isAnimating` guard, no invisible overlay

### 3. Build (HIGH)

- `build-cheapest-tool`: CSS transition first, library last
- `build-compositor-properties`: `transform` and `opacity`; name them, never `all`
- `build-easing-and-duration`: Ease out, short, never `ease-in`
- `build-origin-and-exit`: Grow from the trigger, leave the same way, smaller
- `build-stagger-rarely`: First load only, capped in total

### 4. Guard (HIGH)

- `guard-reduced-motion`: Swap movement for a fade
- `guard-hover-pointer`: Hover effects only where hover exists
- `guard-watch-it-slowed`: Play at a tenth of the speed before calling it done

## How to Use

Read `rules/<name>.md` for the full rule and examples. Sections are defined in `rules/_sections.md`; new rules start from `rules/_template.md`.
