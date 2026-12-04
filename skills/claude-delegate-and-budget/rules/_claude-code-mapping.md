# Claude Code Mapping

Where each decision in this skill is expressed in Claude Code. This is a lookup table, not a rule; other harnesses have their own equivalents.

| Decision | Where it goes |
|----------|---------------|
| Model per call | `model` on the Agent call (an alias only: `haiku`, `sonnet`, `opus`, or `fable`); `model:` in `.claude/agents/*.md` (an alias, a full model ID, or `inherit` = session model) |
| Effort per call | `effort` on the Agent call (`low`…`max`), using the levels in the decision table in `SKILL.md`; `effort:` in the agent file |
| Session level | The user's `/model` and `/effort`, and `ultrathink` typed in their prompt for one deep turn; suggest, don't change |
| Session model switch | Only the user can: `/model` in the CLI, the model menu in the desktop app; applies from the next turn. A session you started: `set_session_model` (no prompt for the same or a cheaper model), or `model` on `start_session` |
| Recurring work | A saved agent: `.claude/agents/<name>.md` with the brief as its prompt and `model:`, `effort:`, `tools:` pinned. On a clock: `/schedule` (a cloud scheduled task). While this session is open: `/loop` |
| Built-ins | `Explore` (read-only) and `Plan` run on the session model unless `model` is passed; pass `haiku` for cheap sweeps |
