---
title: Locate the Project's Transcripts
impact: CRITICAL
impactDescription: the wrong directory mines another project's sessions, or none
tags: gather, transcripts, paths, jsonl
---

## Locate the Project's Transcripts

**Impact: CRITICAL (the wrong directory mines another project's sessions, or none)**

Claude Code stores each project's sessions under `~/.claude/projects/<project-dir>/`. The directory name is the project's absolute path with every path separator and the drive colon replaced by a dash:

| Project path | Transcript dir |
|--------------|----------------|
| `C:\Users\dev\Code\shop` | `~/.claude/projects/C--Users-dev-Code-shop/` |
| `/home/dev/code/shop` | `~/.claude/projects/-home-dev-code-shop/` |

Inside it:

- `<session-id>.jsonl`: one main session per file, one JSON object per line. Lines with `type` `user` or `assistant` carry `message.role` and `message.content` (a string, or a list of blocks of type `text`, `thinking`, `tool_use`, `tool_result`). Each line has a `timestamp`; `isMeta` marks injected turns.
- `<session-id>/subagents/*.jsonl`: subagent transcripts, marked `isSidechain`. Their "user" turns are the parent agent's briefs, not the person; skip them unless the question is about delegation.
- `memory/`: the agent memory for this project; read it as part of the snapshot (`gather-list-what-is-captured`).

The format is internal and changes between versions; if the line types look different, inspect a few lines' keys (never dump content) and adjust. Directory names with other characters (dots, spaces) may be mangled differently: list `~/.claude/projects/` and match on the tail of the path.

**Incorrect (guessing a path and mining whatever matches):**

```text
Agent globs ~/.claude/projects/*shop*/ and gets both `shop` and `shop-legacy`,
then mines 140 sessions from the wrong repository.
```

**Correct (derived from the cwd, confirmed by listing):**

```text
cwd C:\Users\dev\Code\shop -> C--Users-dev-Code-shop
ls ~/.claude/projects/ confirms it; 38 top-level .jsonl files found.
```
