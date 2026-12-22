---
name: claude-mine-session-history
description: Mines a project's past Claude Code session transcripts for lessons that were never written down (repeated user corrections, recurring preferences, gotchas, friction, wished-for skills) and routes the ones that recur across sessions to AGENTS.md, agent memory, a skill, or a lint rule. Use when the user says "mine my history", "mine past sessions", "what do I keep correcting", "what have I told you before", "learn from old sessions", "ruminate", "audit my transcripts", or when starting agent rules for a project that already has session history.
when_to_use: |
  - User asks to mine, review, or learn from past Claude Code sessions or transcripts, or "ruminate"
  - User asks what they keep correcting, repeating, or wishing the agent knew
  - Setting up AGENTS.md, CLAUDE.md, or memory for a project that already has past sessions
  - Periodic upkeep, about once a month, or when an existing rule seems stale
  - Do NOT use for: the current session only (`capture-agent-learnings`), searching one old session for a fact, or projects with no local transcripts
license: MIT
metadata:
  author: piplupjs
  version: "1.1.1"
---

# Claude Mine Session History

Every correction the user typed in an old session is evidence of a rule nobody wrote down. Read the project's past transcripts, keep only what recurs, and route each finding to the place that will stop it recurring. Complements `capture-agent-learnings`, which covers the current session only. Transcripts hold secrets and personal data: the files stay on this machine, but the text agents read goes to the model provider, so the script redacts common secret formats first. It cannot catch every one.

## Workflow

1. **Locate**: find `~/.claude/projects/<project-dir>/*.jsonl` (`gather-locate-transcripts`).
2. **Snapshot**: list what is already captured: AGENTS.md rules, memory index, skill names (`gather-list-what-is-captured`).
3. **Extract**: run `scripts/extract-sessions.py` into a scratch dir outside the repo (`gather-keep-transcripts-local`).
4. **Fan out**: one cheap-tier subagent per batch, same brief and return shape (`extract-*`).
5. **Filter**: merge, keep what recurs in 2+ sessions or proves a rule wrong (`filter-*`).
6. **Present**: one table; apply only what the user approves, each to its right home (`route-*`).
7. **Clean up**: delete the extraction dir; offer the Anchor line once.

## Anchor

A skill runs only when its description triggers; the project's instruction file loads in every session. If that file has no line mentioning this skill, ask the user once whether to add the line below, and add it only on a yes:

```markdown
- **Mine session history**: about once a month, or when starting rules for a project with past sessions, use the `claude-mine-session-history` skill to find corrections and preferences that recur across sessions and were never written down.
```

## Example

Batch findings: three sessions where the user wrote "use pnpm not npm", and one where they fixed a typo in a variable name.

| Finding | Evidence | Destination and action |
|---------|----------|------------------------|
| Use pnpm, never npm | 3 sessions: "use pnpm not npm", "again, pnpm" | AGENTS.md, Commands: add one rule |
| Typo in `userNmae` | 1 session | Dropped: one-off |

## Rule Categories by Priority

| Priority | Category | Impact | Prefix |
|----------|----------|--------|--------|
| 1 | Gather | CRITICAL | `gather-` |
| 2 | Filter | CRITICAL | `filter-` |
| 3 | Extract | HIGH | `extract-` |
| 4 | Route | HIGH | `route-` |

## Quick Reference

### 1. Gather (CRITICAL)

- `gather-locate-transcripts`: Project path with separators and colon as dashes; one `.jsonl` per session
- `gather-keep-transcripts-local`: Scratch dir outside the repo, nothing raw committed or sent out, delete at the end
- `gather-list-what-is-captured`: Snapshot existing rules and memory so workers skip them

### 2. Filter (CRITICAL)

- `filter-recur-across-sessions`: Keep what shows up in 2+ sessions; drop one-off incidents
- `filter-stale-rule-always-counts`: A rule the user contradicted is worth fixing even once
- `filter-quote-and-redact`: The user's own words as evidence, secrets and personal data redacted
- `filter-fewer-stronger-findings`: 3 strong findings beat 10 weak; zero is a valid result

### 3. Extract (HIGH)

- `extract-batch-by-session-count`: About 1 batch per 20 sessions, min 2, max 10
- `extract-cheap-workers-strong-synthesis`: Cheap tier per batch, one return shape; synthesis in the main thread
- `extract-brief-for-signal-types`: Corrections, preferences, gotchas, friction, wished-for skills

### 4. Route (HIGH)

- `route-present-before-applying`: Table of finding, evidence, destination; apply only what is approved
- `route-to-the-right-home`: Shared rule to AGENTS.md, personal preference to memory, skill behavior to the skill
- `route-tool-over-prose`: A mistake a tool can catch gets a lint rule, hook, or script

## How to Use

Read `rules/<name>.md` for the full rule and examples. Section metadata lives in `rules/_sections.md`; new rules start from `rules/_template.md`. Run the script with `python -I scripts/extract-sessions.py --help`.
