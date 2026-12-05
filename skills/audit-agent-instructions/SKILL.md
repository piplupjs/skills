---
name: audit-agent-instructions
description: Audits everything that instructs an agent in a project (AGENTS.md and the files that point to it, the agent's memory store, and installed skills) and prunes entries that are stale, duplicated, low-value, verbose, contradictory, or better enforced by a tool. Use when instruction files or memory have grown since the last audit, after a rule turns out wrong, or when the user says "audit AGENTS.md", "clean up the agent instructions", "prune memory", "AGENTS.md is too long", "dedupe the rules", "is this rule still true", or "the agent keeps ignoring AGENTS.md".
when_to_use: |
  - AGENTS.md, CLAUDE.md or agent memory has gained several rules since the last audit, or has never been audited
  - A rule turned out stale or wrong, or two instruction files or skills disagree
  - The agent skips rules because the file is long, or memory repeats what AGENTS.md already says
  - User says "audit AGENTS.md", "prune memory", "clean up the agent instructions", "dedupe the rules", or "is this rule still true"
  - Do NOT use for: adding a rule learned in the current task (use `capture-agent-learnings`), writing or reviewing one skill, or documenting what the code does (README, docs)
license: MIT
metadata:
  author: piplupjs
  version: "1.0.0"
---

# Audit Agent Instructions

Instruction files only grow: each correction adds a line and nothing takes one away. `capture-agent-learnings` adds rules; this skill is the periodic pass that removes the ones that no longer earn their place, so what remains is short enough to be read and true enough to be followed.

## Workflow

1. **Gather**: put AGENTS.md, every file that points to it, the agent's memory store, and installed skills into one snapshot (`gather-*`).
2. **Judge**: flag each entry against the quality bar; verify every file, command and tool it names against the codebase (`judge-*`).
3. **Exit early**: fewer than about 3 actionable items means report "nothing worth pruning" and stop.
4. **Propose**: one action per flagged item: delete, merge, condense, rewrite, or replace with a tool (`fix-*`).
5. **Report and apply**: a report grouped by file; apply what the user approves; ask before deleting anything git does not track (`report-*`).
6. **Anchor**: if the instruction file has no audit rule, offer once to add the line below (`report-offer-anchor-rule`).

## Anchor

A skill runs only when its description triggers; a line in AGENTS.md is loaded in every session. If the project's instruction file has no audit rule, ask the user once whether to add this line, and add it only on a yes:

```markdown
- **Audit instructions**: when AGENTS.md or agent memory has grown by several rules since the last audit, or a rule turned out wrong, use the `audit-agent-instructions` skill to prune stale, duplicate and tool-enforceable rules.
```

## Flags

| Flag | Means | Action |
|------|-------|--------|
| Stale | Names a file, command, flag, tool or decision that no longer exists | Rewrite or delete |
| Redundant | Same rule twice, in one file or across files | Keep one, in the source of truth |
| Low-value | Fails the quality bar | Delete |
| Verbose | Same meaning fits in fewer words | Condense in place |
| Contradiction | Two files or skills disagree | Ask which wins |
| Session state | Memory entry about finished work or old ids | Delete |
| Tool-enforceable | A lint rule, hook, script or CI check could enforce it | Propose the check; delete the prose once it exists |

## Example

**Before** (the repo moved to pnpm; ESLint already sets `no-restricted-imports` for `src/legacy`):

```markdown
## Commands
- Run `yarn test` before pushing.
- Always make sure the tests pass before you push, because CI will fail if they don't.
- Never import from `src/legacy/`; use `src/core/` instead.
```

**After** (stale command fixed, duplicate merged, lint-enforced rule removed):

```markdown
## Commands
- **Tests**: run `pnpm test` before pushing; CI runs the same suite.
```

## Rule Categories by Priority

| Priority | Category | Impact | Prefix |
|----------|----------|--------|--------|
| 1 | Judge | CRITICAL | `judge-` |
| 2 | Fix | HIGH | `fix-` |
| 3 | Gather | HIGH | `gather-` |
| 4 | Report | MEDIUM | `report-` |

## Quick Reference

### 1. Judge (CRITICAL)

- `judge-quality-bar`: Keep a line only if the agent would get it wrong without it AND it is frequent or costly
- `judge-verify-against-codebase`: Search for every name a rule mentions; never mark stale from memory
- `judge-cross-file-duplicates`: Same rule in two places: keep the source-of-truth copy
- `judge-memory-session-state`: Delete finished tasks, old ids and index lines that point nowhere
- `judge-ask-on-contradiction`: Two files or skills disagree: ask the user which wins
- `judge-skill-descriptions`: Cut bloat; flag skills that overlap or contradict AGENTS.md

### 2. Fix (HIGH)

- `fix-prefer-tool-enforcement`: Propose the lint rule, hook, script or CI check; delete the prose once it exists
- `fix-condense-in-place`: Shorten a verbose rule where it stands; keep the reason
- `fix-distill-and-merge`: A new rule only when 2+ entries imply it; merge narrow rules into the broader one

### 3. Gather (HIGH)

- `gather-every-source`: Follow pointer files; include memory and installed skills
- `gather-one-snapshot`: Concatenate into one file; per-file reads only for verification

### 4. Report (MEDIUM)

- `report-grouped-by-file`: Each item with flag, reason and action; counts at the end
- `report-ask-before-untracked-deletes`: Git-tracked deletions can be undone; memory files usually cannot
- `report-offer-anchor-rule`: Offer once to add the standing "Audit instructions" line; add it only on a yes

## How to Use

Read individual rule files for the full rule and examples:

```
rules/judge-quality-bar.md
```

Section metadata lives in `rules/_sections.md`; new rules start from `rules/_template.md`.
