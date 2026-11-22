# Claude Code Mapping

Where each term in this skill lives in Claude Code, read from the docs in November 2026. This is a lookup table, not a rule; other harnesses have their own equivalents, and these values change between versions.

| Skill term | In Claude Code |
|------------|----------------|
| `Shell(..., timeout=)` | `timeout` in milliseconds on the Bash or PowerShell call. Default 120000 (2 min), maximum 600000 (10 min); changed by `BASH_DEFAULT_TIMEOUT_MS` and `BASH_MAX_TIMEOUT_MS` |
| What the timeout does | It does not kill the command. The command moves to the background (unless it starts with `sleep`) and the result reads `Command did not complete within its 120s timeout and was moved to the background`, with a task ID and an output file. A `cd` inside it does not carry over. Treat that result as a decision point: wait for the task on purpose, or stop it |
| `Shell(..., background=true)` | `run_in_background: true`. Output goes to a file; read it with `Read`. The session is told when the task ends, so do other work instead of polling |
| `Stop(task)` | `TaskStop` with the task ID. Also stops a background subagent by ID or name |
| A watch instead of a loop | `Monitor`: runs a command in the background and feeds each output line back as an event |
| Background time limit | None in a local interactive session, so an orphan runs until stopped. In unattended runs (`-p`, Agent SDK, CI, cloud): 30 minutes by default, 2 hours at most |
| Stdin | The PowerShell tool gives a child waiting on stdin end-of-file instead of hanging. Not documented for Bash; pass the flag either way |
| MCP tool call | Moves to a background task after 2 minutes. Wall-clock limit `MCP_TOOL_TIMEOUT`, default about 28 hours. Idle limit (no response and no progress) 5 minutes for network servers, 30 for stdio; `CLAUDE_CODE_MCP_TOOL_IDLE_TIMEOUT` changes it |
| Per-server MCP limit | `"timeout": 600000` (milliseconds) on the server's entry in `.mcp.json`. The user's to set; suggest it |
| `Agent(...)` stop rule | `maxTurns` in a `.claude/agents/*.md` file returns the output so far, marked partial. A stall timeout (`CLAUDE_ASYNC_AGENT_STALL_TIMEOUT_MS`, default 10 minutes) covers a subagent that goes silent |
| `Message(to=...)` | `SendMessage` to the agent's ID; it also resumes a subagent that finished or was stopped with `TaskStop`, with its context |
| A question left unanswered | `askUserQuestionTimeout` (`60s`, `5m`, `10m`) lets an `AskUserQuestion` close and the session continue. Permission prompts never resolve by themselves. The user's to set; suggest it |
| Unattended caps | `--max-turns` and `--max-budget-usd` on `claude -p`. There is no wall-clock flag |

Sources:

- [Tools reference: timeout and output limits, background commands, Monitor](https://code.claude.com/docs/en/tools-reference)
- [MCP: time limits on tool calls, automatic backgrounding](https://code.claude.com/docs/en/mcp)
- [Subagents: frontmatter fields, resuming](https://code.claude.com/docs/en/sub-agents)
- [Environment variables](https://code.claude.com/docs/en/env-vars)
- [CLI reference](https://code.claude.com/docs/en/cli-reference)
