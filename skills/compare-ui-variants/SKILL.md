---
name: compare-ui-variants
description: Builds three working versions of one piece of UI that differ on a named axis, shows them one at a time in the real page behind a switcher, then promotes the chosen one and deletes the rest. Use when the user wants options before committing to a design, or says "show me a few versions", "try different designs", "explore options", "variants", "A/B this layout", "prototype", or "I'm not sure how this should look".
when_to_use: |
  - User asks for several versions, options, or directions for a component or section
  - The user keeps rejecting single attempts and cannot say what they want instead
  - A layout or density decision is easier to judge by looking than by describing
  - Do NOT use for: production A/B experiments with traffic, picking a component library (choose-ui-design), or work where the user already described the design
license: MIT
metadata:
  author: piplupjs
  version: "1.0.0"
---

# Compare UI Variants

People recognise the right design faster than they can describe it. Give them three real answers to the same brief, in place, and let them choose. Three tints of one idea teach nothing. Not for traffic experiments or designs that are already decided.

## Workflow

1. **Scope one piece.** A whole settings page is too big; its plan selector is about right. State in one sentence what it is, where it sits, and what it must do. If the request spans several, take the most important one and say so.
2. **Read the ground.** Tokens, components, `DESIGN.md`, neighbours, and real width. Every variant must look native to this product.
3. **Name the axis first.** Choose one axis from the table and spread the variants along it. Write the names down before any code: "Quiet", "Dense", "Editorial", never "Option A". If two differ only in color or wording, replace one.
4. **Build in the real page.** One variant at a time, at full size, with the real neighbours, realistic copy, and the number of items the page really has. Every button works.
5. **Switch by URL.** `?variant=dense` selects one, so a reload keeps it and a link shares it. A small fixed bar with Left and Right keys flips between them instantly. Keep it plain and outside the design system, ignore its keys while a field has focus, and load it only in development.
6. **Check each one.** It renders, it responds, the console is clean, and it holds at 320 px. All variants meet the same floor: keyboard access, contrast, reduced motion. That is never what varies.
7. **Hand over the choice and stop.** Use the table below. Do not mark a favourite; if asked, answer from how often the screen is used and who uses it.
8. **Promote one, delete the rest.** Move the winner to its proper place in the project's conventions. Delete the other variants, the switcher, and the query parameter, then search for their names. For another round, take new positions around the one they leaned toward.

## Axes

| Axis | One end | Other end |
|------|---------|-----------|
| Density | Scan 30 rows at once | One item with room |
| Structure | Table | Cards, timeline, split view |
| Emphasis | Number first | Trend or action first |
| Interaction | Edit in place | Step-by-step dialog |
| Personality | Quiet tool | Expressive moment |

## Example

Brief: a usage card on the billing page, checked weekly.

**Before (one idea, three tints):**

```text
Option A: blue card    Option B: green card    Option C: blue card, larger radius
```

**After (one axis, emphasis; three positions):**

| Variant | Leads with | Right when | Costs |
|---------|-----------|------------|-------|
| Meter | How much is left | People worry about hitting the limit | Hides the trend |
| Trend | The last 30 days | Usage is spiky | Needs more width |
| Forecast | The expected bill | Cost is the real question | Wrong in the first days of a month |

```tsx
const variants = { meter: UsageMeter, trend: UsageTrend, forecast: UsageForecast };

const Usage = variants[searchParams.get("variant") as keyof typeof variants] ?? UsageMeter;
```

## Boundaries

- Three variants by default, five at most. Two distinct ones beat three padded ones.
- Production code imports nothing from the variant files, apart from the temporary page hookup you remove in step 8.
- Commit nothing until a variant is chosen, unless the user asks.
- After the choice, record why it won with `remember-ui-decisions`; the reason guides the next screen.

## Anchor

The project's instruction file loads in every session; a skill loads only when its description triggers. After applying this skill, if that file (AGENTS.md, CLAUDE.md, or the file it points to) does not mention it, ask the user once whether to add the line below under the section that fits. Add it only on a yes; after a no, do not ask again this session.

```markdown
- **UI options**: when the look of a component is undecided or the user has rejected two attempts, use the `compare-ui-variants` skill to show three distinct versions in place instead of guessing again.
```
