---
title: Match the Style of the Surrounding Rules
impact: HIGH
impactDescription: a rule that looks different reads as a note, not as a convention
tags: write, style, formatting, consistency
---

## Match the Style of the Surrounding Rules

**Impact: HIGH (a rule that looks different reads as a note, not as a convention)**

A new rule should be indistinguishable from its neighbours. Copy what the section already does: bullet marker, bold lead-in labels, sentence case, code formatting for names, line length, and language.

- Do not add date, author, or origin tags (`NEW`, `learned 2026-11-09`, `from review`). Git blame records that.
- Do not reformat, reorder, or reword the rules around it; the diff should show only the learning.
- Do not add emphasis the file does not use (capitals, exclamation marks, emoji).

**Incorrect (different marker, a tag, a different voice):**

```markdown
- **Naming**: files are kebab-case.
- **Exports**: named exports only.
* NEW (learned from review): You should ALWAYS make sure that barrel files are avoided!!
```

**Correct (reads like the two rules above it):**

```markdown
- **Naming**: files are kebab-case.
- **Exports**: named exports only.
- **Barrels**: no `index.ts` re-exports; import from the file that defines the symbol.
```
