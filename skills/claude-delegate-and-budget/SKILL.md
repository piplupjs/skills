---
name: claude-delegate-and-budget
description: Decides whether to do work inline or hand it to a subagent, which model tier the subagent gets, and what effort (thinking) level each piece runs at, so tokens and wall-clock go where they change the outcome. Use when planning any multi-step or multi-file task, before spawning any agent, when writing a subagent definition, or when the user says "use a subagent", "parallelize this", "spawn agents", "use haiku/sonnet/opus", "which model", "think harder", "ultrathink", "effort level", "this is slow", "burning tokens", "too expensive", or "be efficient".
when_to_use: |
  - Planning how to execute a task that spans several files, several independent chunks, or a long investigation, even if the user never mentions agents
  - About to spawn a subagent, pick its model, or set its effort; or writing a `.claude/agents/*.md` definition
  - User mentions subagents, parallel or background agents, model tiers (haiku, sonnet, opus, fable), thinking or effort levels, "ultrathink", cost, speed, or token usage
  - A delegated result came back thin or wrong, a fix has failed twice, or the session feels slow or expensive for the work it is doing
  - Do NOT use for: choosing a model for an application the user is building (API/SDK model selection), or one- or two-tool-call tasks that need no planning
license: MIT
metadata:
  author: piplupjs
  version: "1.3.0"
---

# Claude Delegate and Budget

The scarce resources are the main thread's context window, wall-clock, and tokens. Keep judgment-heavy work in the main thread, push reading-heavy and independent work to subagents, give each piece the cheapest model and lowest effort that can finish it correctly. Not for picking models inside an app the user is building.

## Workflow

1. **Shape**: split the task into chunks; mark each independent or dependent, reading-heavy or judgment-heavy, verifiable or not.
2. **Decide**: inline by default; delegate only for parallel independent chunks, context protection, or fresh eyes (`decide-*`).
3. **Brief**: goal, what is ruled out, pointers, scope, return shape (`brief-*`).
4. **Model**: tier to judgment and the cost of a wrong answer; inherit when unsure; Fable only if the user says yes; inline, the user switches at phase changes (`model-*`).
5. **Effort**: scale to stakes and brief width, never to task length (`effort-*`).
6. **Launch and wait**: independent agents in one message; verify before reporting done (`brief-launch-and-wait`).

## Decision Table

Model and effort columns are for subagents.

| Work | Where | Model | Effort |
|------|-------|-------|--------|
| A handful of tool calls, target known; a quick check | Inline | session | session |
| Sweep many files, return pointers | Read-only subagent | haiku / sonnet | low |
| Long test run; routine commit, push, PR | Subagent | haiku | low |
| Spelled-out edit across many files | Subagent | haiku / sonnet | low |
| Bounded implementation with a clear spec | Subagent | sonnet | medium |
| Independent review of a diff | Subagent | inherit | high |
| Ambiguous debugging, design, cross-cutting refactor | Inline | session | session (flag if low) |
| Security, data migration, irreversible step, 2 failed attempts | Inline, re-verify, ask | session | session (flag if low) |

In Claude Code, see `rules/_claude-code-mapping.md` for where `model` and `effort` are set.

## Rule Categories by Priority

| Priority | Category | Impact | Prefix |
|----------|----------|--------|--------|
| 1 | Decide | CRITICAL | `decide-` |
| 2 | Brief | HIGH | `brief-` |
| 3 | Model | MEDIUM | `model-` |
| 4 | Effort | MEDIUM | `effort-` |

## Quick Reference

### 1. Decide (CRITICAL)

- `decide-inline-by-default`: A handful of tool calls, a known target, or a result you need next: do it yourself
- `decide-delegate-for-parallel-work`: Only independent chunks get faster; launch them in one message
- `decide-delegate-to-protect-context`: Delegate sweeps and long output; keep the conclusion and `file:line` pointers
- `decide-delegate-for-fresh-eyes`: Review and diagnosis by an agent given the evidence, not your hypothesis

### 2. Brief (HIGH)

- `brief-like-a-peer`: Goal, what is ruled out, pointers not content, scope, conventions, done
- `brief-ask-for-a-decision-shape`: Verdict first, capped length, pointers, what was not checked; relay what matters
- `brief-launch-and-wait`: Background by default; never redo, predict, or collide with delegated work; verify edits

### 3. Model (MEDIUM)

- `model-tier-to-judgment`: Haiku for mechanical and verifiable, Sonnet for bounded coding, Opus for judgment; Fable only on the user's yes
- `model-inherit-when-unsure`: Session model by default; downgrade only for precise, verifiable, cheap-to-be-wrong work
- `model-cost-per-completed-task`: Count retries and your re-checks; when a run fails: brief, then effort, then tier up to Opus
- `model-haiku-for-routine-git`: Commit, push, PR in one Haiku low-effort call; stop on conflicts and hook failures
- `model-switch-session-at-phase-change`: A session can't switch itself; ask the user at phase changes, or use a subagent or new session
- `model-cheap-fanout-strong-synthesis`: Cheap workers per slice with one return shape; you merge and decide

### 4. Effort (MEDIUM)

- `effort-scale-to-stakes`: Effort follows the cost of being wrong, not the size of the task
- `effort-low-for-narrow-briefs`: Narrow brief + low effort + cheap model; wide brief + high effort + strong model
- `effort-raise-before-irreversible`: Re-verify before destructive steps, after two failures, and on unconfirmed matches
- `effort-flag-session-mismatch`: Say in one line when the session setting does not fit; never change it silently

## Anchor

The project's instruction file loads in every session; a skill loads only when its description triggers. After applying this skill, if that file (CLAUDE.md, or the AGENTS.md it points to) does not mention it, ask the user once whether to add the line below under the section that fits. Add it only on a yes; after a no, do not ask again this session.

```markdown
- **Delegation and effort**: use the `claude-delegate-and-budget` skill when planning a multi-step task and before spawning any subagent.
```

## How to Use

Read `rules/<name>.md` for the full rule and examples. Section metadata lives in `rules/_sections.md`; new rules start from `rules/_template.md`.
