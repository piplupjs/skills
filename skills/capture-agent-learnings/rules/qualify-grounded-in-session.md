---
title: Capture Only What the Session Taught
impact: CRITICAL
impactDescription: generic advice adds lines without adding knowledge
tags: qualify, evidence, corrections, conventions
---

## Capture Only What the Session Taught

**Impact: CRITICAL (generic advice adds lines without adding knowledge)**

Every rule needs a source in this session. Valid sources:

- **A correction**: the user said the approach was wrong and stated how it is done here.
- **A failed attempt**: something broke, and the fix showed a command, flag, or order of steps that was not written down.
- **A convention followed**: a pattern found in the existing code and applied. Confirm it in more than one place before calling it a convention; one file is an example, not a rule.
- **A decision made**: no convention existed, and one was chosen with the user.

General good practice that any agent already knows ("write tests", "handle errors", "keep functions small") is not a learning. It tells the next agent nothing about this project.

**Incorrect (advice with no source in the session):**

```markdown
- Write clean, well-tested code and handle errors gracefully.
```

**Correct (the user said "services never throw, they return a Result"):**

```markdown
- **Errors**: services return `Result<T, AppError>`; only controllers map errors to HTTP responses.
```
