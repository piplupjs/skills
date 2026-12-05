---
title: Size Batches by Session Count
impact: HIGH
impactDescription: one giant batch overflows a worker; dozens of tiny ones cost more than they find
tags: extract, batches, fan-out, since
---

## Size Batches by Session Count

**Impact: HIGH (one giant batch overflows a worker; dozens of tiny ones cost more than they find)**

Run `scripts/extract-sessions.py`. It writes one readable text file per session (user and assistant text only; tool calls, tool results, thinking, system reminders, and long blocks dropped) and splits them into manifest files `batches/batch_<n>.txt`.

- Default batch count: about 1 per 20 sessions, at least 2, at most 10. The script picks it; pass `--batches N` to override.
- Use `--since YYYY-MM-DD` on a repeat run to read only sessions since the last pass; on a first pass, read everything.
- Pass `--include-subagents` only when the question is about delegation; subagent "user" turns are briefs, not the person.
- Fewer than 3 sessions: skip the fan-out and read them in the main thread.

The script prints counts only. Report those counts, not session content.

**Incorrect (all 120 sessions in one worker):**

```text
One subagent gets 120 sessions; it reads the first 30 closely,
skims the rest, and misses the correction that recurs in sessions 70-110.
```

**Correct (6 batches of 20, round-robin by date):**

```text
python -I scripts/extract-sessions.py <dir> "$SCRATCH/mine"
sessions written: 120, batches: 6
```
