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
npx skills add piplupjs/skills --skill audit-agent-instructions
npx skills add piplupjs/skills --skill claude-mine-session-history
npx skills add piplupjs/skills --skill verify-before-done
npx skills add piplupjs/skills --skill speed-up-agent-checks
npx skills add piplupjs/skills --skill define-agent-roles
npx skills add piplupjs/skills --skill animate-ui
npx skills add piplupjs/skills --skill polish-ui
npx skills add piplupjs/skills --skill make-ui-accessible
npx skills add piplupjs/skills --skill stress-test-ui
npx skills add piplupjs/skills --skill compare-ui-variants
npx skills add piplupjs/skills --skill remember-ui-decisions
npx skills add piplupjs/skills --skill review-ui
```

Add `-g` to install globally instead of per-project, or `-a <agent>` to
target a specific agent (e.g. `-a claude-code`).

List everything in this repo first if you want to see what's available:

```bash
npx skills add piplupjs/skills --list
```

Or install every skill at once as a Claude Code plugin:

```text
/plugin marketplace add piplupjs/skills
/plugin install piplupjs@piplupjs
```

Plugin skills are namespaced, for example `/piplupjs:review-ui`. Use either
the plugin or `npx skills`, not both, or each skill loads twice.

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
- **Audit instructions**: when AGENTS.md or agent memory has grown by several rules since the last audit, or a rule turned out wrong, use the `audit-agent-instructions` skill to prune stale, duplicate and tool-enforceable rules.
- **Mine session history**: about once a month, or when starting rules for a project with past sessions, use the `claude-mine-session-history` skill to find corrections and preferences that recur across sessions and were never written down.
- **Verify before done**: before reporting a task done, use the `verify-before-done` skill: run the changed behaviour and say what was verified and what was not; "it compiles" is not proof.
- **Fast checks**: when testing a small change is slow, use the `speed-up-agent-checks` skill; while iterating, run the fast-tier command for the file you changed, never the full suite.
- **Agent roles**: before creating or changing a subagent or agent role file, use the `define-agent-roles` skill: add a role only when it changes what the agent sees, can do, or returns, and define it by its tools, input, Do NOT list and output.
- **Motion**: use the `animate-ui` skill before adding or changing an animation or transition; nothing animates on a keyboard shortcut or an action repeated all day.
- **UI polish**: after building or changing a screen, use the `polish-ui` skill for a finishing pass on type, spacing, surfaces, states and copy before showing it.
- **Accessibility**: use the `make-ui-accessible` skill when building or changing an interactive component or form; every action works by keyboard and every control has a name.
- **UI edge cases**: before calling a screen done, use the `stress-test-ui` skill: worst-case data, 320 px, a slow load, and zero, one and many items.
- **UI options**: when the look of a component is undecided or the user has rejected two attempts, use the `compare-ui-variants` skill to show three distinct versions in place instead of guessing again.
- **Design decisions**: read `DESIGN.md` before building or changing UI; when the user corrects a visual choice, use the `remember-ui-decisions` skill to propose it as a rule with its reason.
- **UI review**: before merging a change that people see, use the `review-ui` skill on the affected screens; findings need evidence and a location.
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
- briefing a subagent like a peer (goal, what is ruled out, the findings
  already reached, pointers, one snapshot file when it must read many small
  files, scope, return shape), launching in the background, and never redoing or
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
- routing before writing: a mistake a lint rule, hook, script, or check can
  catch becomes that tool instead of a line of prose; a lesson about a skill
  goes in that skill; work too big for now is reported as a follow-up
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

### `audit-agent-instructions`

Audits everything that instructs an agent in a project (`AGENTS.md` and the
files that point to it, the agent's memory store, and installed skills) and
prunes what no longer earns its place. The counterpart to
`capture-agent-learnings`: that skill adds rules, this one removes them.
Covers:

- the quality bar: a line stays only if the agent would get it wrong without
  it and it comes up often or is costly to miss
- what gets flagged: stale names (verified against the codebase, not
  guessed), duplicates across files, low-value and verbose lines,
  contradictions (the user decides which wins), and session leftovers in
  memory
- fixes: replacing a rule with a lint rule, hook, script or CI check,
  condensing in place, and merging narrow rules into the broader one; a new
  rule only when two or more entries point to it
- gathering every source into one snapshot so per-file work is only
  verification
- a report grouped by file with counts, an early exit when little is
  actionable, and a question before deleting memory files git cannot restore

See `skills/audit-agent-instructions/SKILL.md` for the index and `skills/audit-agent-instructions/rules/` for one file per rule.

### `claude-mine-session-history`

Mines a project's past Claude Code session transcripts for lessons that were
never written down, and routes the ones that recur to the right place.
Complements `capture-agent-learnings`, which covers the current session only.
Covers:

- gathering: finding `~/.claude/projects/<project-dir>/*.jsonl`, keeping
  transcripts and extracts in a scratch dir outside the repo (they hold
  secrets and personal data), and listing what is already captured
- extracting: a stdlib-only script (`scripts/extract-sessions.py`) that turns
  transcripts into readable user and assistant text and splits them into
  batches (about 1 per 20 sessions, 2 to 10), then one cheap-tier subagent
  per batch, briefed on corrections, preferences, gotchas, friction, and
  wished-for skills
- filtering: only what recurs across 2+ sessions, or shows an existing rule
  is wrong; the user's own words quoted with secrets redacted; fewer,
  stronger findings
- routing: a findings table shown before any edit; shared rules to
  `AGENTS.md`, personal preferences to agent memory, skill behavior to that
  skill, and checkable mistakes to a lint rule, hook, or script

See `skills/claude-mine-session-history/SKILL.md` for the index, `skills/claude-mine-session-history/rules/` for one file per rule, and `skills/claude-mine-session-history/scripts/extract-sessions.py` for the extraction script.

### `verify-before-done`

Makes an agent prove a change works by running the changed behaviour before
it reports the task done, and report exactly what was and was not verified.
A build, a type check, or a lint is a precondition, not proof. Covers:

- planning the check: naming, before the first edit, the observable result
  that proves success and how to get it, and reproducing a reported bug
  before fixing it
- exercising the change: the user's exact case instead of a nearby proxy, a
  test that fails without the change and passes with it, and the real path
  end to end (run the CLI, call the endpoint, load the page and look)
- checking the evidence: reading the output instead of trusting an exit code
  or truncated logs, running the related existing tests for regressions,
  fixing the root cause instead of swallowing errors or skipping tests, and
  inspecting delegated work by its diff, not its summary, widening checks in
  stages from the one test to the full suite, and rerunning failures first
  with quiet output
- reporting: what was verified and how, what was not and why, failures and
  flaky results quoted, never "should work", and exact steps for the user
  when a check cannot run here (a device, credentials, a missing service)

See `skills/verify-before-done/SKILL.md` for the index and `skills/verify-before-done/rules/` for one file per rule.

### `speed-up-agent-checks`

Makes the check loop an agent runs after each change fast, for projects
where even a one-line change takes minutes to test. The tests are rarely
the slow part: install, build, type check, app start, and test-runner start
are paid before the first test runs, on every check. Covers:

- measuring: timing each phase of one trivial change before changing
  anything, and comparing before and after under the same conditions
- setup: removing repeated install, build, and seed before cutting any
  tests, keeping watchers, the dev server, and the database running so the
  agent reads them instead of restarting them, and parallel workers only up
  to the free cores
- selecting: fast, affected, and full tiers, each with a time budget,
  replaying past CI failures before trusting an "affected tests" rule, and
  moving slow or flaky tests out of the fast tier
- recording: the exact command per tier in the project's instruction file,
  and optionally a post-edit hook that runs the fast tier
- design: logic in plain functions so a change is checked without the app
- a lookup table of single-test, affected, failed-first, quiet, watch, and
  warm-environment options per tool (`rules/_fast-commands.md`)

See `skills/speed-up-agent-checks/SKILL.md` for the index and `skills/speed-up-agent-checks/rules/` for one file per rule.

### `define-agent-roles`

Designs an agent role (a saved subagent or agent definition) as a contract
instead of a persona, and first decides whether a separate role is needed.
A role helps only when it changes what the agent sees, what it can do, or
what it must return; a title or a "senior engineer" line does not. Covers:

- deciding: the split test, and extending or merging an existing role
  (including the harness's built-ins) before adding one
- the contract: tools listed explicitly and kept to what the job needs,
  input that excludes the author's conclusion for checking roles, a Do NOT
  list naming the shortcut the role is tempted to take, a fixed output with
  evidence per claim and a "Not checked" line, skills named instead of
  pasted know-how, and a description written as what, when, and not-for
- wiring: the role that made a change never gives the final verdict, one
  role asks the user before irreversible actions, and chained roles hand
  off through files
- maintaining: testing a role on a planted fault before relying on it,
  fixing each miss with one specific line, and retiring idle roles
- a role file template, common roles with their tools and limits, and the
  Claude Code fields (`rules/_role-template.md`)

See `skills/define-agent-roles/SKILL.md` for the index and `skills/define-agent-roles/rules/` for one file per rule.

### `animate-ui`

Decides whether something should move, then builds the motion. Covers:

- the gate: how often it is seen and what the motion explains; nothing
  animates on a keyboard shortcut
- starting values for duration, distance, curve, and origin, used only where
  the project has none
- reversing halfway, never blocking input, reduced motion, hover gating, and
  removing motion without leaving invisible elements

See `skills/animate-ui/SKILL.md` for the index and `skills/animate-ui/rules/` for one file per rule.

### `polish-ui`

A finishing pass on a UI that works but looks rough. Covers:

- marks of generated UI to remove
- grouping, one primary action, type hierarchy, stable digits
- one depth strategy, matching corners, one meaning per color
- the states nobody mocked up, and copy that says what happens

See `skills/polish-ui/SKILL.md` for the index and `skills/polish-ui/rules/` for one file per rule.

### `make-ui-accessible`

Builds and fixes UI so it works by keyboard, screen reader, touch, and zoom,
tied to WCAG 2.2 AA criteria. Covers native elements, accessible names, focus
and dialogs, composite widgets, forms, contrast, target size, and live
regions, with the thresholds in one table.

See `skills/make-ui-accessible/SKILL.md` for the index and `skills/make-ui-accessible/rules/` for one file per rule.

### `stress-test-ui`

Breaks a UI on purpose and reports what visibly broke. Covers:

- realistic worst-case data, and zero, one, many, and missing values
- container widths, zoom, and wrap versus truncate versus clamp
- layout shift, slow and failed requests, and fast repeated clicks
- a table from what you see to its usual cause and fix

See `skills/stress-test-ui/SKILL.md` for the index and `skills/stress-test-ui/rules/` for one file per rule.

### `compare-ui-variants`

Builds three working versions of one piece of UI that differ on a named axis,
shows them one at a time in the real page, then promotes the chosen one and
deletes the rest.

See `skills/compare-ui-variants/SKILL.md`.

### `remember-ui-decisions`

Keeps visual decisions and their reasons in `DESIGN.md`, taken from existing
code and from the user's design corrections, so later sessions match. The
visual counterpart of `capture-agent-learnings`.

See `skills/remember-ui-decisions/SKILL.md`.

### `review-ui`

Reviews a screen, flow, or UI diff in one pass using the skills above, and
returns one ranked list with evidence, fixes, and a ship or do-not-ship
verdict. A small read-only script (Node, no packages) finds the places to
check and lists the words on screen, to compare with what the code does.

See `skills/review-ui/SKILL.md`.

## Validating changes

`python scripts/validate-skills.py` checks every skill against the
conventions in `AGENTS.md`. Run `git config core.hooksPath .githooks` once
per clone to run it as a pre-commit hook.

## Credits

`capture-agent-learnings` routing, `audit-agent-instructions`,
`claude-mine-session-history`, and `verify-before-done` draw on ideas from
[poteto/brainmaxxing](https://github.com/poteto/brainmaxxing) (MIT).

`speed-up-agent-checks` and the staged-check rules in `verify-before-done`
draw on ideas from the `smart-test` skill in
[rysweet/amplihack](https://github.com/rysweet/amplihack), the `test-quick`
skill in [laurigates/claude-plugins](https://github.com/laurigates/claude-plugins),
the `speed-up-tests` skill by compoodment on ClawHub, and Flavio Copes's
[How to speed up tests for AI coding agents](https://flaviocopes.com/fast-tests-for-agents).

The UI skills (`animate-ui`, `polish-ui`, `make-ui-accessible`,
`stress-test-ui`, `compare-ui-variants`, `remember-ui-decisions`,
`review-ui`) draw on ideas from
[jakubkrehel/skills](https://github.com/jakubkrehel/skills) (MIT),
[emilkowalski/skills](https://github.com/emilkowalski/skills) (MIT),
[ibelick/ui-skills](https://github.com/ibelick/ui-skills) (MIT),
[Dammyjay93/interface-design](https://github.com/Dammyjay93/interface-design),
and [transitions.dev](https://transitions.dev/skill). The text and examples
are our own; no CSS from transitions.dev is included.

## License

MIT
