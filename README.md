# skills

Agent Skills for [skills.sh](https://skills.sh) / `npx skills`-compatible
coding agents (Claude Code, Cursor, Codex, OpenCode, and 25+ others).

## Install

```bash
npx skills add piplupjs/skills --skill code-spacing
npx skills add piplupjs/skills --skill coding-principles
npx skills add piplupjs/skills --skill write-react-code
npx skills add piplupjs/skills --skill react-project-structure
npx skills add piplupjs/skills --skill tanstack-start-project-structure
npx skills add piplupjs/skills --skill choose-ui-design
npx skills add piplupjs/skills --skill claude-delegate-and-budget
npx skills add piplupjs/skills --skill capture-agent-learnings
npx skills add piplupjs/skills --skill write-shell-commands
npx skills add piplupjs/skills --skill escape-stuck-tasks
```

Add `-g` to install globally instead of per-project, or `-a <agent>` to
target a specific agent (e.g. `-a claude-code`).

List everything in this repo first if you want to see what's available:

```bash
npx skills add piplupjs/skills --list
```

## Keep a skill from being skipped

`npx skills add` does not edit your project's instruction file, and a skill
runs only when its description triggers. A line in `AGENTS.md` is loaded in
every session, so add the line for each skill you installed:

```markdown
- **Code spacing**: use the `code-spacing` skill whenever writing, refactoring, or reviewing code.
- **Coding principles**: use the `coding-principles` skill whenever writing, reviewing, refactoring, or designing code.
- **React code**: use the `write-react-code` skill whenever writing or editing a React component or hook.
- **Project structure**: use the `react-project-structure` skill before creating, moving, or naming a file or folder in the React app.
- **Routes**: use the `tanstack-start-project-structure` skill before adding or changing a route, a loader, or the router and start wiring.
- **UI design**: use the `choose-ui-design` skill before building or redesigning a page, screen, or section whose look is not already specified.
- **Delegation and effort**: use the `claude-delegate-and-budget` skill when planning a multi-step task and before spawning any subagent.
- **Capture learnings**: before reporting a task done, use the `capture-agent-learnings` skill to add any best practice you identified, followed or created as a new rule in AGENTS.md under the relevant section.
- **Shell commands**: use the `write-shell-commands` skill before the first terminal command of a session; never put file content or a script over 2,000 characters in a command (heredoc, `echo >`, `python -c`), write the file with the file tool and run it.
- **Stuck tasks**: use the `escape-stuck-tasks` skill before running anything that may not return (a server, a watcher, a test suite, an install, a poll loop, a subagent); run the slow step alone with a deadline, and after two hangs of the same cause change the route instead of waiting again.
```

If you skip this, each skill offers once to add its own line the first time
it runs, and adds it only on a yes.

## Skills in this repo

### `code-spacing`

Teaches an AI coding agent good vertical-whitespace (blank line) conventions
when writing, refactoring, or reviewing code — for readability and developer
experience.

Core rule: a blank line marks a conceptual boundary, not a decoration. Covers:

- grouping logically related lines vs. separating distinct steps
- never padding the inside of a block
- collapsing runs of multiple blank lines to one
- spacing between functions, classes, and methods (with the Python 2-blank-line
  exception called out)
- import spacing, comment placement, and return/throw statements
- a language quick-reference table (Python, JS/TS, Java, Go, C/C++, Rust, SQL)
- deferring to an existing formatter (Prettier, Black, gofmt, rustfmt) when
  one is configured

See `skills/code-spacing/SKILL.md` for the index and `skills/code-spacing/rules/` for one file per rule.

### `coding-principles`

Applies core software-engineering principles (DRY, SOLID, YAGNI, KISS, and
related design heuristics) whenever writing, reviewing, refactoring, or
reasoning about code. Governs how code should be structured (not what it should
do), so it applies to any coding task regardless of language or framework.

Priority order when principles conflict: correctness > clarity/simplicity
(KISS, YAGNI) > non-repetition (DRY) > extensibility (SOLID, OCP). Includes a
concrete application workflow for writing new code and reviewing/refactoring
existing code, with guidance on surfacing tradeoffs explicitly rather than
picking silently when principles conflict.

See `skills/coding-principles/SKILL.md` for the index and `skills/coding-principles/rules/` for one file per rule.

### `write-react-code`

Writes React components and hooks in one fixed, scannable shape. Covers:

- body order (State → Compute → Services → Compute → Form → Callbacks → Table
  → Effects) with padded section headers
- stable (`useCallback`) callback refs when an effect reads the ref
- repeated markup represented as data and rendered with `map`

See `skills/write-react-code/SKILL.md` for the index and `skills/write-react-code/rules/` for one file per rule.

### `react-project-structure`

Organizes a React app's source, whatever the framework or router (Next.js,
React Router, TanStack Start, Vite SPA). Covers:

- top-level folders (`components/`, `features/`, `lib/`, `hooks/`,
  `providers/`, `styles/`, `config/`, `generated/`) and thin route modules
- feature slices bounded by backend domain, grouped by page area (`list/`,
  `details/`, `profile/`, `create/`, one folder per tab), split by role folder
- kebab-case names, one entity prefix per feature, role suffixes (`.view`,
  `.form`, `.dialog`, `.schema`, `.service`, …)
- views vs forms, and loading a detail record once and sharing it by context

See `skills/react-project-structure/SKILL.md` for the index and `skills/react-project-structure/rules/` for one file per rule.

### `tanstack-start-project-structure`

The TanStack Start layer on top of `react-project-structure`. Covers:

- the file route tree: pathless layouts, optional params, thin file routes
- detail pages as a shell route plus one route per tab
- loaders that prefetch query options, with loading and error views wired on
  the route
- one home each for the router, `src/start.ts`, client/server config, and the
  generated route tree

See `skills/tanstack-start-project-structure/SKILL.md` for the index and `skills/tanstack-start-project-structure/rules/` for one file per rule.

### `choose-ui-design`

Chooses where each layer of a UI comes from before building it, then adapts
the pick to the project. Covers:

- reading the stack and classifying the surface (marketing vs product)
- finding references first: flows on Mobbin, product details on Kargul's
  swipe file
- one base system (shadcn/ui by default), with AlignUI Pro and Pro blocks
  rebuilt on it from their designs; sections from shadcnblocks, one
  signature effect from Aceternity UI or React Bits, bento layouts from
  bentogrids.com, backgrounds from grainient.supply
- mapping everything to project tokens and a motion budget

See `skills/choose-ui-design/SKILL.md` for the index and `skills/choose-ui-design/rules/` for one file per rule.

### `claude-delegate-and-budget`

Decides how an agent spends its context, tokens, and wall-clock: whether a
piece of work stays inline or goes to a subagent, which model tier the
subagent gets, and what effort (thinking) level each piece runs at. Covers:

- inline by default; delegate only for parallel independent chunks, to keep
  bulk reading out of the main context, or for an unanchored review
- briefing a subagent like a peer (goal, what is ruled out, pointers, scope,
  return shape), launching in the background, and never redoing or
  predicting delegated work; open questions come back to the main thread,
  and results are relayed outcome first
- after a run hits friction (a retry, a workaround, a blocked step), offering
  to fix the cause in the environment; a task delegated for the third time
  is offered as a saved agent or a scheduled job on the tier that passed
- Haiku for mechanical and verifiable work, Sonnet for bounded coding, Opus
  for judgment, Fable on request; cost judged per completed task; cheap
  fan-out with strong synthesis
- routine git chores (commit, pull, push, open a PR) batched into one Haiku
  call at low effort, stopping on conflicts, hook failures, or anything that
  would need force
- switching the session model for inline work: a session cannot switch
  itself, so at each phase change it asks the user to move down or up, or
  routes the stretch to a subagent or a new session, weighing the cache
  re-read a switch costs
- effort scaled to the cost of being wrong, low for narrow briefs, raised
  before irreversible steps and after repeated failures, and a one-line
  flag when the session setting does not fit
- a Claude Code mapping (`model` / `effort` on the Agent call, agent-file
  frontmatter, `ultrathink`, `/model`, `/effort`), kept as a lookup table in
  `rules/_claude-code-mapping.md`

See `skills/claude-delegate-and-budget/SKILL.md` for the index and `skills/claude-delegate-and-budget/rules/` for one file per rule.

### `capture-agent-learnings`

Captures the best practices an agent identified, followed, or created during
a task and writes each one as a rule in the project's `AGENTS.md`, under the
section it belongs to. Covers:

- what qualifies: durable beyond the task, not already enforced by a tool or
  an existing rule, and grounded in the session (a correction, a failed
  attempt, a convention found, a decision made)
- where it goes: the source-of-truth file behind any pointer files, the
  nearest `AGENTS.md` in a monorepo, the existing section that fits, and an
  updated rule instead of a duplicate
- how it is worded: one imperative, specific bullet with its reason, in the
  style of the rules around it
- reporting every rule added, and asking before overturning an existing one
- anchoring the habit: the skill offers once to add a "Capture learnings"
  line to `AGENTS.md`, and adds it only on a yes

See `skills/capture-agent-learnings/SKILL.md` for the index and `skills/capture-agent-learnings/rules/` for one file per rule.

### `write-shell-commands`

Writes terminal commands for the shell that will actually run them, so a
command succeeds on the first attempt instead of failing and being retried.
The rules come from a scan of real agent transcripts on Windows, ranked by
how often each failure occurred. Covers:

- size: file content goes through the file tool, never a heredoc, `echo >`,
  or `sed -i`; a script over 2,000 characters is written to a file and run
  (long commands are cut off on Windows and fail with a misleading quote
  error)
- detecting the OS, the shell, and which tool runs which shell before the
  first command; one syntax per command; commands shown to the user written
  for the user's shell
- Git Bash on Windows: quoted forward-slash paths, `/tmp` versus native
  programs, backslashes in `node -e` / `python -c`, and UTF-8 for Python
- PowerShell: no Unix commands or POSIX operators, double quotes in
  arguments to native programs (5.1), and exit codes that do not mean
  failure
- recovering: classify the failure from its error text, change the form,
  and never resend the form that failed
- a Unix-to-PowerShell lookup table, kept in
  `rules/_powershell-equivalents.md`

See `skills/write-shell-commands/SKILL.md` for the index and `skills/write-shell-commands/rules/` for one file per rule.

### `escape-stuck-tasks`

Keeps an agent from waiting forever on a command, a tool call, or another
agent, and gets it out of a hang without the user stepping in. An agent
cannot interrupt its own tool call, so the rules act before a call starts
and after it returns. They are ranked by a scan of real agent transcripts:
of the commands a timeout cut off, nearly all were chains of several
commands, half ran on the default limit, and about one poll loop in four
had no bound. Covers:

- bounding the call: naming its kind first (returns, long, never returns,
  may prompt), the slow step alone in its call, servers and watchers in the
  background with a readiness check that gives up, a deadline sized to the
  work with a shorter one inside the command, every wait loop with a
  counter, a failure state, and a printed verdict, and non-interactive
  flags
- telling slow from stuck: a budget stated before the wait, progress read
  from output growth, CPU, and ports instead of the clock, and the waits
  that are not the agent's to end (a permission prompt, a question to the
  user, a lock someone else holds)
- escaping: read the last lines before stopping anything, stop the whole
  process tree and only what the session started, name the cause and change
  the form instead of the timeout, close a route after two hangs of one
  cause, and never kill a migration, rebase, publish, or apply mid-write
- subagents and tool calls: a stop rule and "return what you have" in every
  brief, a ladder for a subagent that goes silent, and reading the state
  before resending an MCP or browser call that timed out
- finishing: stopping every background task the session started, and
  reporting a hung check as not verified instead of as passed
- two lookup tables: non-interactive flags per tool
  (`rules/_non-interactive-flags.md`) and where timeouts, background runs,
  and stop tools live in Claude Code (`rules/_claude-code-mapping.md`)

See `skills/escape-stuck-tasks/SKILL.md` for the index and `skills/escape-stuck-tasks/rules/` for one file per rule.

## License

MIT
