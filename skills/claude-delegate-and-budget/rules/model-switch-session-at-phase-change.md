---
title: Switch the Session Model at Phase Changes, Through the User
impact: MEDIUM
impactDescription: a whole session on one model pays the top tier for the mechanical stretches and starves the hard ones
tags: model, session, inline, switch, phase, opusplan, cache
---

## Switch the Session Model at Phase Changes, Through the User

**Impact: MEDIUM (a whole session on one model pays the top tier for the mechanical stretches and starves the hard ones)**

Inline work runs on the session model, and a session cannot change its own model: `/model` is typed by the user, and harnesses that expose a set-model tool refuse it for the calling session. So the switch happens through the user, at the points where the kind of work changes, not once at the start.

1. **Spot the phase change**: design or debugging done and a long mechanical stretch ahead (apply the plan, bulk edits, chores), or the reverse: mechanical work that turned into ambiguous debugging, security, or a failed fix.
2. **Pick the cheapest route that works**:

| Stretch ahead | Route |
|---------------|-------|
| A few cheap steps | Stay; or one subagent with `model` set (`model-haiku-for-routine-git`) |
| Long and mechanical, needs this context | Ask the user to switch down (`/model sonnet`, or the app's model menu) |
| Long and self-contained | A new session on the cheaper model, briefed fresh; a session you started can be re-set without asking the user when the model is the same or cheaper |
| Hard, on a cheap session model | Ask the user to switch up to Opus; Fable only as a question, never a nudge |
| Plan, then execute, repeatedly | Mention `opusplan` (Opus in plan mode, Sonnet after) where it is available |

3. **Count the cache**: prompt caches are per model, so the first turn after a switch re-reads the whole context at the uncached price. Suggest a switch down only when the stretch ahead is long, or right after `/compact` or `/clear`.
4. **Ask at the boundary, then end the turn**: one line with the reason and the exact switch. It applies from the next turn, so stop there instead of doing the next phase on the old model.
5. **One ask per phase**: if the user declines, keep going on the current model and tune per call; ask again only when the phase changes again.

**Incorrect (plan done on Opus, then forty file edits on Opus with no word):**

```text
"Plan approved. Starting the 40 renames now."
```

**Correct (one line at the boundary, then stop):**

```text
"Plan is settled; the rest is 40 spelled-out renames plus a test run. Switching this session
 to Sonnet (`/model sonnet` or the model menu) would cost less from here, and I'll ask to move
 back if anything needs judgment. Say go on either model."
```

Reference: [Claude Code model configuration: /model, opusplan](https://code.claude.com/docs/en/model-config)
