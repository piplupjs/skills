# Claude Code Mapping

Where each decision in this skill is expressed in Claude Code. This is a lookup table, not a rule; other harnesses have their own equivalents.

| Decision | Where it goes |
|----------|---------------|
| Model per call | `model` on the Agent call (an alias only: `haiku`, `sonnet`, `opus`, or `fable`); `model:` in `.claude/agents/*.md` (an alias, a full model ID, or `inherit` = session model) |
| Effort per call | `effort` on the Agent call (`low`…`max`), using the levels in the decision table in `SKILL.md`; `effort:` in the agent file |
| Session level | The user's `/model` and `/effort`, and `ultrathink` typed in their prompt for one deep turn; suggest, don't change |
| Session model switch | This session: only the user can, with `/model` in the CLI or the model menu in the desktop app; applies from the next turn. A session you started: `model` on `start_session`, or `set_session_model` only to the same or a cheaper model; ask the user before any switch up, and never switch a session you did not start |
| Recurring work | A saved agent: `.claude/agents/<name>.md` with the brief as its prompt and `model:`, `effort:`, `tools:` pinned. It is a project file every later session loads, so write one only when the user asks or approves, show it first, and never widen `tools:` beyond the task; design its contract with `define-agent-roles`. On a clock: `/schedule` (a cloud scheduled task that runs and spends without the user); suggest it, the user creates it. While this session is open: `/loop` |
| Built-ins | `Explore` (read-only) and `Plan` run on the session model unless `model` is passed; pass `haiku` for cheap sweeps |

None of these changes is destructive, and each can be undone (switch back, delete the file, cancel the task). They change what later sessions and agents run and spend, so they stay within what the user asked for.
