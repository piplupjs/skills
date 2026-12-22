---
name: remember-ui-decisions
description: Keeps a project's visual decisions in a DESIGN.md file - tokens, depth, density, component patterns and the reason for each - by extracting them from existing code and from the user's design corrections, so later sessions build UI that matches. Use when starting UI work in a project with no written design rules, after the user corrects a visual choice, or when they say "remember this style", "keep it consistent", "create a DESIGN.md", "I keep telling you", or "document our design system".
when_to_use: |
  - The user corrected a look, spacing, color, motion, or wording choice that will come up again
  - Starting UI work in a project that has screens but no written design rules
  - UI from different sessions looks inconsistent, or the same visual correction keeps coming back
  - User asks to create, update, or prune DESIGN.md
  - Do NOT use for: non-visual project rules (capture-agent-learnings), choosing a new design direction (choose-ui-design), or recording your own taste
license: MIT
metadata:
  author: piplupjs
  version: "1.0.0"
---

# Remember UI Decisions

Every visual correction is something the agent did not know. Write it down once, with its reason, where the next session reads it. Record only what the project or the user decided, never your own preference. For non-visual rules use `capture-agent-learnings`.

## Workflow

1. **Find the home.** An existing `DESIGN.md`, `.interface-design/system.md`, or design section in the instruction file is the home; do not start a second one. Otherwise propose `DESIGN.md` at the repo root.
2. **Collect.** From code: the theme file, the shared components, and three finished screens. From the session: the signals below.
3. **Generalize one level.** "The pricing card has no border" is too narrow and "never use borders" too broad; "raised surfaces use `shadow-raised`, not a border" is right. Skip one-offs that a different screen would never meet.
4. **Get the reason.** Use the user's words. If they gave none, propose one marked *inferred* and ask; a wrong reason misleads every later decision.
5. **Prefer a check.** If a lint rule, a token, or a component default can enforce it, propose that, and keep one line for the reason.
6. **Propose, then write.** Show the entries and any conflict with an existing rule. Write what the user approves. Tighten or replace a rule that failed; never add a near-duplicate.
7. **Link it.** A file no agent loads changes nothing; offer the line in Anchor.

## Signals

| Signal | Example | Record |
|--------|---------|--------|
| Correction | "No, softer shadow, not a border" | The rule and the reason |
| Silent edit | The user changed your `400ms` to `200ms` | Their value |
| Repeated nudge | "Smaller." "Still too big." "OK" | Where it ended, not the steps |
| Rejection | "Undo that", or picking variant B | What to avoid; ask why |
| Same value in most components | 36 px buttons in 9 of 10 places | The majority; list the outlier as drift |

Bugs, one page's copy, and misunderstandings of the task are not design decisions.

## File Format

Keep it under about 150 lines: name tokens, do not copy the theme file. Drop sections that have nothing decided.

```markdown
# Design

Dense internal tool, used all day. Calm over expressive.

## Surfaces

- Raised surfaces (cards, menus, dialogs) use `shadow-raised`, never a border.
  Why: borders made stacked panels look like a wireframe.

## Components

- Button: 36 px high, `rounded-md`, one filled button per view.

## Avoid

- Entrance animations on tables. Why: people reload them all day.
```

Usual sections: Character, Color, Type, Spacing, Surfaces, Motion, Components, Copy, Avoid.

## Example

**Before (no value, no scope, no reason):**

```markdown
- Use nicer shadows and don't make animations too slow.
```

**After (someone who was not there can follow it):**

```markdown
- Menus and popovers open in 150 ms and close in 100 ms (`--duration-fast`).
  Why: opened dozens of times an hour; 300 ms felt like waiting.
```

Test each entry: could a new agent, reading only this line, still build the wrong version? Then it needs a value, a token, or an exception.

## Keeping It True

- Before UI work, read the file and follow it. If the request contradicts it, ask which one wins.
- If code and file disagree, report the drift; do not quietly rewrite either.
- Prune when asked, or when the file outgrows its limit: merge duplicates, and delete rules that a check now enforces.

## Anchor

The project's instruction file loads in every session; a skill loads only when its description triggers. After applying this skill, if that file (AGENTS.md, CLAUDE.md, or the file it points to) does not mention it, ask the user once whether to add the line below under the section that fits. Add it only on a yes; after a no, do not ask again this session.

```markdown
- **Design decisions**: read `DESIGN.md` before building or changing UI; when the user corrects a visual choice, use the `remember-ui-decisions` skill to propose it as a rule with its reason.
```
