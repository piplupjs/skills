---
title: Snapshot What Is Already Captured
impact: CRITICAL
impactDescription: without it, workers rediscover existing rules and the table fills with noise
tags: gather, snapshot, dedupe, agents-md, memory
---

## Snapshot What Is Already Captured

**Impact: CRITICAL (without it, workers rediscover existing rules and the table fills with noise)**

Before fanning out, build a short list of what is already written down, and put it in every extraction brief so workers skip it:

- Rule headings or bold labels from AGENTS.md (or the file CLAUDE.md points to), nested ones included.
- The memory index (`MEMORY.md`, one line per memory).
- Installed skill names, so a wished-for skill that exists is reported as "not triggering", not "missing".

Keep it to one line per item; workers need the topic, not the full text. Keep the full files in the main thread for the filter step, where a finding that contradicts an existing rule matters most (`filter-stale-rule-always-counts`).

**Incorrect (no snapshot; half the findings already exist):**

```text
Findings: "use pnpm" (already in AGENTS.md), "commit to main" (already in memory),
"wants a review skill" (installed, never triggered: reported as missing).
```

**Correct (snapshot in the brief):**

```text
Already captured, skip unless contradicted:
- AGENTS.md: Commands/pnpm only, Tests/run one package, Migrations/never edit applied
- Memory: commit straight to main, ask before pushing
- Skills: code-review, capture-agent-learnings
```
