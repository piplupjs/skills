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
  version: "1.1.1"
---

# Review UI

Report failures you can show, not preferences. Change nothing unless asked. Not for logic or security review.

## Workflow

1. **Scope.** State what is in and what is left out. If too large, take one complete flow. For a diff, include screens using a changed shared part.
2. **Scan before you judge.** From the project, run:

   ```bash
   node <this skill's folder>/scripts/scan-ui.mjs <files or folders in scope>
   ```

   It prints places to check, their rules, and the words on screen. If it cannot run, search for the table's triggers, read those rule files, and say so. Do so for a missing skill too.
3. **Read the project's rules.** `DESIGN.md`, instruction files, tokens, shared components. A consistent convention is not a finding, unless it fails people: an accessibility gap in a shared part is one finding. The same thing done two ways is too.
4. **Use it.** Run the app if you can. Complete the flow by mouse, then keyboard; try 320 px, desktop, both themes. For a diff, compare with the base branch.
5. **Answer every place the scan lists**: finding, fine, or not verified. Then look for what a pattern cannot see, in table order.
6. **Compare the words with the code.** Fill in the scan's part 3 table: the cases in the code, then those in the text. A missing or wrong one is a finding. Check part 4 the same way.
7. **Merge.** One root cause is one finding with all its locations. Fix shared parts before leaves.
8. **Report** in the format below, by severity, then table order. 15 findings at most, but list every High.

| Order | Question | Skill | Trigger → rule files |
|---|---|---|---|
| 1 | Can everyone operate it? | `make-ui-accessible` | `onClick`, overlay, `outline-none` → `semantic-*`, `keyboard-*`; inputs → `form-*`; color → `perceive-*` |
| 2 | Does it survive real use? | `stress-test-ui` | lists, user text, `truncate` → `data-*`, `box-*`; requests → `time-*` |
| 3 | Is the next step clear, and true? | `polish-ui` | labels, messages, states → `state-*`, `layout-*` |
| 4 | Does it look intended? | `polish-ui` | the rest |
| 5 | Does motion help or delay? | `animate-ui` | `transition`, `animation` → all |

## Severity

- **High**: blocks a task, loses or misstates data, or hides content or a control. Words that misstate a money, access, or delete action are High.
- **Medium**: slows people down, confuses them, or breaks the product's own consistency.
- **Low**: cosmetic, in one place; or it only might break.

Always High once confirmed: an action that cannot be reached by keyboard; a control with no name or no visible focus; text below its contrast minimum; content cut off at 320 px or 200% zoom; meaning shown by color alone; an irreversible action with no confirmation; an error with no way forward; large movement that ignores reduced motion.

Suggest the smallest fix: delete → native element → existing token or component → corrected value → something new.

## Report Format

```markdown
**Verdict: do not ship** (1 high). Scope: invite dialog, 3 files. Not in scope: member list.

| # | Severity | Where | Problem and evidence | Fix |
|---|---|---|---|---|
| 1 | High | `InviteDialog.tsx:41` | Close is a `div`; Tab skips it (tested) | `<button aria-label="Close">` |
| 2 | Medium | `InviteDialog.tsx:58` | Failure shows "Error"; typed emails are lost (forced a 500) | Keep the input, say what failed, offer retry |

Scan answers: one line per question. Fixed sets: the filled-in table.
Checked: keyboard, 320 px, failed request, words. Not checked: screen reader.
Working well: focus returns to the trigger; empty state has one clear action.
```

- Any High means **do not ship**; none means **ship**, or **no blockers found in code, not run** if you could not run it.
- For a diff, mark each finding *introduced* or *already there*. Only introduced ones decide the verdict.
- **Code can confirm** what follows from it with certainty: a `div` with only `onClick`, a missing name, a fixed 480 px width at 320 px, the contrast of known colors. Rate these normally.
- **Only a render can confirm** how things look together, timing, or styles set elsewhere. List those as *not verified*.

## Example

```text
Before: The spacing feels a bit off and the modal could be more modern.
After:  Medium, `InviteDialog.tsx:22`: label and field gaps are both 16 px, so labels
        read as belonging to the field above. Use 6 and 20 px.
```

## Anchor

The project's instruction file loads in every session; a skill loads only when its description triggers. After applying this skill, if that file (AGENTS.md, CLAUDE.md, or the file it points to) does not mention it, ask the user once whether to add the line below under the section that fits. Add it only on a yes; after a no, do not ask again this session.

```markdown
- **UI review**: before merging a change that people see, use the `review-ui` skill on the affected screens; findings need evidence and a location.
```
