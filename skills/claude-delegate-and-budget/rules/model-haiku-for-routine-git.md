---
title: Give Routine Git and PR Chores to Haiku at Low Effort
impact: MEDIUM
impactDescription: running commit, push, and PR steps on Opus or Fable pays the top tier to type commands whose output git itself checks
tags: model, haiku, git, commit, pull, push, pull-request, chores
---

## Give Routine Git and PR Chores to Haiku at Low Effort

**Impact: MEDIUM (running commit, push, and PR steps on Opus or Fable pays the top tier to type commands whose output git itself checks)**

Routine git work is the clearest case for the cheapest tier: the steps are known, every command reports success or failure on its own, and a wrong commit message is cheap to fix. Haiku at `effort="low"` handles it. Sonnet adds nothing here; save it for the PR description of a large, cross-cutting diff.

| Haiku, low effort | Stays with you (or stops the subagent) |
|-------------------|----------------------------------------|
| `status`, `diff --stat`, `log` summaries | Choosing which of several unrelated changes belong in this commit |
| Stage named files, commit with a message from the diff plus your one-line why | Merge or rebase conflicts, a failing hook, a rejected push |
| Fast-forward `pull`, create or switch a branch | Force push, `reset --hard`, history rewrite, `--no-verify` |
| Push, open a PR with a title and body from the commits | Deciding whether to push or open a PR at all: that is the user's call |

1. **Batch**: commit, push, and PR go in one call. Each subagent pays a fixed start-up cost (system prompt, tool definitions), so three calls for three commands waste it; one command on a short session is cheaper inline.
2. **Brief the why**: the subagent sees only the diff. Give the one-line reason for the change, the repo's commit style, and any attribution lines the commit must end with.
3. **Pass only the user's authorization**: push or open a PR only when the user asked for it; the subagent inherits that permission, not a wider one.
4. **Stop on anything not routine**: any non-zero exit, conflict, or hook failure means stop and report the exact error. Never retry with force or skipped hooks. You fix it, or ask.
5. **Return shape**: branch, commit SHA, PR URL, or the failing command and its error.

**Incorrect (top-tier session runs the chores turn by turn, re-sending its whole context each time):**

```text
Bash("git add src/auth.ts src/auth.test.ts")
Bash("git commit -m ...")
Bash("git push -u origin fix/token-refresh")
Bash("gh pr create ...")
```

**Correct (one cheap call, routine path only, stops on anything else):**

```text
Agent(model="haiku", effort="low", prompt="
  In <repo>, on branch fix/token-refresh: stage src/auth.ts and src/auth.test.ts only,
  commit (imperative subject <= 72 chars, why: refresh tokens expired one minute early;
  end with the attribution line <line>), push with -u, open a PR to main with a
  title and a short body from the commit. The user asked for the push and the PR.
  If any command fails, a hook rejects, or a conflict appears: stop, do not force or
  skip hooks, and return the command and its error.
  Return: commit SHA, PR URL.")
-> you check the SHA and URL before telling the user it is done
```

Reference: [Claude Code subagents](https://code.claude.com/docs/en/sub-agents)
