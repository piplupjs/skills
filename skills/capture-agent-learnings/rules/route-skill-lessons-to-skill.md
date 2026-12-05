---
title: Put a Lesson About a Skill in That Skill
impact: HIGH
impactDescription: a fix for a skill written into AGENTS.md is read only in this project and leaves the skill wrong everywhere else
tags: route, skills, skill-file
---

## Put a Lesson About a Skill in That Skill

**Impact: HIGH (a fix for a skill written into AGENTS.md is read only in this project and leaves the skill wrong everywhere else)**

When the lesson is about how a skill works (a wrong step, a missing edge case, an instruction that misfired), the fix belongs in the skill, not in the project's rules:

- **The skill lives in this repo** (`.agents/skills/`, `.claude/skills/`, `skills/`): read it, then edit the rule or step that caused the mistake. Search first so the fix does not repeat or contradict it.
- **The skill is installed from elsewhere** (`npx skills add`, a plugin): do not edit the installed copy, which the next update overwrites. Tell the user what went wrong and the change you would make upstream.

AGENTS.md still gets a line when the lesson is about this project (a path, a command, a convention the skill cannot know).

**Incorrect (a patch for a skill, filed as a project rule):**

```markdown
- When using the `release` skill, run `pnpm build` before `pnpm changeset publish`; the skill forgets.
```

**Correct (the skill's own step fixed, in the repo that owns it):**

```text
Edited .agents/skills/release/SKILL.md, step 3: "Run `pnpm build`, then `pnpm changeset publish`."
Report: "Fixed the release skill's step order; no AGENTS.md line."
```
