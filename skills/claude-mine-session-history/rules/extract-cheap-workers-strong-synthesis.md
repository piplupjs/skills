---
title: Cheap Workers per Batch, Strong Synthesis in the Main Thread
impact: HIGH
impactDescription: a strong model reading every batch costs many times more for the same raw notes
tags: extract, subagents, model-tier, synthesis
---

## Cheap Workers per Batch, Strong Synthesis in the Main Thread

**Impact: HIGH (a strong model reading every batch costs many times more for the same raw notes)**

Reading a batch and noting candidate findings with quotes is bounded, checkable work. Deciding which candidates recur, which contradict a rule, and where each belongs is judgment. Split them the way `claude-delegate-and-budget` describes (`model-cheap-fanout-strong-synthesis`):

- One subagent per batch, launched in one message, on a cheap tier (Haiku or Sonnet) at low effort.
- Every worker gets the same brief and the same return shape, and writes its notes to `findings_<n>.md` next to the batches, returning only the path and a count.
- The main thread reads all findings files, merges duplicates across batches, and applies the filters. Never delegate the filter or the routing.

If a worker's notes come back thin or without quotes, fix the brief before raising the tier.

**Incorrect (strong tier everywhere, synthesis delegated):**

```text
6 Opus workers at high effort, plus a seventh Opus agent to merge
their notes and decide what to add. The main thread applies its list unread.
```

**Correct (cheap reading, judgment kept):**

```text
6 Haiku workers, low effort, one shape: findings_<n>.md.
Main thread merges 41 candidates into 9, filters to 3, presents the table.
```
