---
name: define-agent-roles
description: Designs an agent role (a saved subagent or agent definition) as a contract of what it sees, which tools it may use, what it must not do, and the exact output it returns, and first decides whether a separate role is needed at all. Use when creating, reviewing, or fixing a subagent or agent role file, or when the user says "create a subagent", "make a reviewer agent", "set up agent roles", "agent persona", "agent team", "multi-agent workflow", "my agent keeps doing X", or "the reviewer just agrees with me".
when_to_use: |
  - Creating or editing a `.claude/agents/*.md` file or another harness's saved agent definition
  - Designing a set of agents for a workflow (planner, implementer, test author, reviewer, verifier) or a "persona" for one
  - A saved agent overstepped (edited when it should review, approved its own work), returned output that could not be used, or only agreed with the author
  - User says "create a subagent", "agent roles", "persona", "agent team", "multi-agent", or "reviewer agent"
  - Do NOT use for: whether to delegate a task now, its model or effort, or briefing a one-off subagent (claude-delegate-and-budget); checking finished work (verify-before-done)
license: MIT
metadata:
  author: piplupjs
  version: "1.0.0"
---

# Define Agent Roles

A separate role pays for itself only when it changes what the agent sees, what it can do, or what it must return. Define it by those three and a Do NOT list; a persona line ("You are a senior architect") changes little. Keep know-how in skills the role names, not in the role file. Not for one-off delegation or model choice (`claude-delegate-and-budget`).

## Workflow

1. **Decide**: apply the split test; extend an existing role before adding one (`decide-*`).
2. **Contract**: write input, tools, Do, Do NOT, skills to use, and output (`contract-*`); start from `rules/_role-template.md`.
3. **Wire**: no role approves its own work; chained roles hand off through files (`wire-*`).
4. **Show**: show the file to the user before saving it; every later session loads it.
5. **Test**: run it once on a case with a planted fault before relying on it (`maintain-test-with-planted-fault`).
6. **Maintain**: turn each miss into one Do or Do NOT line; retire roles that never change an outcome (`maintain-*`).
7. **Anchor**: offer the line in Anchor once.

## The Split Test

| The role changes | Example | Separate role? |
|------------------|---------|----------------|
| What it sees | Reviewer gets the diff, not the author's reasoning | Yes |
| What it can do | Auditor has no Edit or Write | Yes |
| What it returns | Verifier returns pass/fail with command output | Yes |
| Only its title or tone | "Senior architect" with the same tools and context | No: a checklist for the main agent |

## Anchor

The project's instruction file loads in every session; a skill loads only when its description triggers. After applying this skill, if that file (AGENTS.md, CLAUDE.md, or the file it points to) does not mention it, ask the user once whether to add the line below under the section that fits. Add it only on a yes; after a no, do not ask again this session.

```markdown
- **Agent roles**: before creating or changing a subagent or agent role file, use the `define-agent-roles` skill: add a role only when it changes what the agent sees, can do, or returns, and define it by its tools, input, Do NOT list and output.
```

## Example

**Before (a persona, all tools, no output):**

```markdown
---
name: reviewer
description: Expert code reviewer.
---
You are a world-class engineer with 20 years of experience. Review the code thoroughly and fix any issues.
```

**After (a contract):**

```markdown
---
name: code-reviewer
description: Review a diff for correctness bugs before commit. Use after an implementation step. Not for style.
tools: Read, Grep, Glob
---
Input: a diff or branch name. Ignore any note on why the change is correct.
Do: read the changed files and their callers; for each suspected bug, give the input that breaks it and the wrong result.
Do NOT: edit files, report style, or report a finding without a failure scenario.
Skills: coding-principles.
Output: file:line | severity | failure scenario | verified yes/no, then "Not checked: ...".
```

## Rule Categories by Priority

| Priority | Category | Impact | Prefix |
|----------|----------|--------|--------|
| 1 | Decide | CRITICAL | `decide-` |
| 2 | Contract | CRITICAL | `contract-` |
| 3 | Wire | HIGH | `wire-` |
| 4 | Maintain | MEDIUM | `maintain-` |

## Quick Reference

### 1. Decide (CRITICAL)

- `decide-split-test`: A role must change what the agent sees, can do, or returns
- `decide-extend-before-adding`: Overlapping roles misroute; extend or merge first

### 2. Contract (CRITICAL)

- `contract-least-privilege-tools`: List tools explicitly; only what the job needs
- `contract-input-without-conclusions`: Reviewers get artifacts, not the author's verdict
- `contract-do-not-list`: Forbid the shortcut this role is tempted to take
- `contract-output-shape`: Fixed fields, evidence per claim, a "Not checked" line
- `contract-skills-not-persona`: Name skills; drop credentials and adjectives
- `contract-trigger-description`: What, when, and not-for, so routing picks it right

### 3. Wire (HIGH)

- `wire-no-self-approval`: The maker never gives the final verdict; one role asks before irreversible actions
- `wire-handoff-by-file`: Chained roles pass files at known paths, not summaries

### 4. Maintain (MEDIUM)

- `maintain-test-with-planted-fault`: Prove it catches a known fault and stays in bounds
- `maintain-fix-with-a-rule-line`: One Do or Do NOT line per miss; retire idle roles

## How to Use

Read individual rule files for the full rule and examples:

```
rules/decide-split-test.md
```

The role file template and harness fields are in `rules/_role-template.md`. Section metadata lives in `rules/_sections.md`; new rules start from `rules/_template.md`. Briefing a one-off subagent: `claude-delegate-and-budget` (`brief-like-a-peer`, `decide-delegate-for-fresh-eyes`).
