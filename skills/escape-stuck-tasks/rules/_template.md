---
title: Rule Title Here
impact: MEDIUM
impactDescription: Optional description of impact
tags: tag1, tag2
---

## Rule Title Here

**Impact: MEDIUM (optional impact description)**

Brief explanation of the rule and why it matters. Name the text the hang leaves behind (a timeout message, the last line of output), so the rule can be found from it.

<!-- Examples are commands in a `bash` or `powershell` fence, with output in a `text` fence. Write harness options in the pseudo-call form `Shell(command="...", timeout="300s", background=true)`, `Stop(task)`, and `Agent(prompt="...")`, so the rule reads the same in any harness; the Claude Code names live in `_claude-code-mapping.md`. Use generic paths and project names, never a real user's. -->

**Incorrect (description of what's wrong):**

```bash
bad command here
```

**Correct (description of what's right):**

```bash
good command here
```

Reference: [Link to documentation or resource](https://example.com)
