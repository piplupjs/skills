---
title: List Tools Explicitly and Give Only What the Job Needs
impact: CRITICAL
impactDescription: a reviewer that can edit will fix instead of report; an omitted tools list grants everything
tags: contract, tools, permissions, least-privilege
---

## List Tools Explicitly and Give Only What the Job Needs

**Impact: CRITICAL (a reviewer that can edit will fix instead of report; an omitted tools list grants everything)**

Tool limits are the one part of a role the harness enforces; prompt lines are only requests. So:

- Write the tools list out. In Claude Code, leaving `tools:` out gives the role every tool the session has, MCP tools included.
- Start from read-only and add a tool only when a step needs it.
- A shell can write files and run anything. A role that must not change files gets no shell, or a permission rule that limits it to named commands.
- When a run fails for lack of a tool, ask the user before widening; do not widen to make the run pass.

**Incorrect (no list, so every tool):**

```markdown
---
name: security-auditor
description: Audit the code for vulnerabilities.
---
Only read the code. Do not change anything.
```

**Correct (the limit is enforced, not requested):**

```markdown
---
name: security-auditor
description: Audit a diff for vulnerabilities. Use before merging changes to auth, input handling, or secrets.
tools: Read, Grep, Glob
---
```
