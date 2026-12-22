---
name: review-ui
description: Reviews a screen, flow or UI diff across accessibility, resilience, layout, copy, polish and motion, and returns one ranked list of findings with file, evidence, fix and a ship or do-not-ship verdict. Use when the user asks for a design or UX review of something that exists, or says "review this UI", "critique this screen", "design review", "is this ready to ship", "what's wrong with this page", or "check the UI in this PR".
when_to_use: |
  - Reviewing a finished screen, a flow, or the interface changes in a branch or pull request
  - User asks what is wrong with a page, or whether its UI is ready to ship
  - Several kinds of problems are likely and need one ranked list instead of five separate passes
  - Do NOT use for: reviewing logic, data, or security in a diff, building new UI, or a request about one known problem (use the matching skill directly)
license: MIT
metadata:
  author: piplupjs
  version: "1.0.0"
---

# Review UI

One pass over the whole interface, ending in a short ranked list someone can act on. Report failures you can show, not preferences. Read-only: change nothing unless the user also asked for fixes. Not for logic, data, or security review.

## Workflow

1. **Scope.** State it: the screen, flow, or diff, plus what is left out. If it is too large to inspect properly, take one complete flow rather than a glance at everything. For a diff, also list screens that use a changed shared component or token.
2. **Read the project's rules.** `DESIGN.md`, instruction files, tokens, shared components. A deliberate, consistent convention is not a finding. The same thing done two ways is.
3. **Use it.** Run the app if you can. Complete the flow by mouse, then by keyboard; look at 320 px, desktop, and both themes. For a diff, compare with the base branch.
4. **Check in this order**, using the skill for each if it is installed. Problems near the top make the lower ones irrelevant.
5. **Merge.** One root cause is one finding with all its locations. A token or shared-component fix comes before fixing each leaf.
6. **Report** in the format below, 15 findings at most, then stop.

| Order | Question | Skill |
|-------|----------|-------|
| 1 | Can everyone operate it? | `make-ui-accessible` |
| 2 | Does it survive real data, widths, and slow loads? | `stress-test-ui` |
| 3 | Is it clear what matters and what to do next? | `polish-ui` (layout, state) |
| 4 | Do type, surfaces, and color look intended? | `polish-ui` |
| 5 | Does motion help or delay? | `animate-ui` |

If a skill is missing, check that area from general knowledge and say so.

## Severity

- **High**: blocks a task, loses or misstates data, or hides content or a control.
- **Medium**: slows people down, confuses them, or breaks the product's own consistency.
- **Low**: cosmetic, in one place.

Always High once confirmed: an action that cannot be reached by keyboard; a control with no name or no visible focus; text below its contrast minimum; content cut off at 320 px or 200% zoom; meaning shown by color alone; an irreversible action with no confirmation; an error with no way forward; large movement that ignores reduced motion.

## Prefer the Smaller Fix

Suggest the first that works: delete it → use the native element → reuse a project token or component → correct the value → add something new.

## Report Format

```markdown
**Verdict: do not ship** (1 high). Scope: invite dialog, 3 files. Not in scope: member list.

| # | Severity | Where | Problem and evidence | Fix |
|---|----------|-------|----------------------|-----|
| 1 | High | `InviteDialog.tsx:41` | Close is a `div`; Tab skips it (tested) | `<button aria-label="Close">` |
| 2 | Medium | `InviteDialog.tsx:58` | Failure shows "Error"; typed emails are lost (forced a 500) | Keep the input, say what failed, offer retry |

Checked: keyboard, 320 px, light and dark, failed request. Not checked: screen reader.
Working well: focus returns to the trigger; empty state has one clear action.
```

- Any High means **do not ship**; none means **ship**, with the rest as follow-up.
- For a diff, mark each finding *introduced* or *already there*. Only introduced ones decide the verdict.
- Code alone proves declared values; how it looks or behaves needs a render. Otherwise mark it *not verified*, not a finding.

## Example

**Before (taste, no location, nothing to do):**

```text
The spacing feels a bit off and the modal could be more modern.
```

**After:**

```text
Medium, `InviteDialog.tsx:22`: label-to-field and field-to-field gaps are both 16 px,
so labels read as belonging to the field above. Use 6 px and 20 px.
```

## Anchor

The project's instruction file loads in every session; a skill loads only when its description triggers. After applying this skill, if that file (AGENTS.md, CLAUDE.md, or the file it points to) does not mention it, ask the user once whether to add the line below under the section that fits. Add it only on a yes; after a no, do not ask again this session.

```markdown
- **UI review**: before merging a change that people see, use the `review-ui` skill on the affected screens; findings need evidence and a location.
```
