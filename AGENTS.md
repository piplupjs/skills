# AGENTS.md

## Skills — Vercel + skills.sh (agentskills.io) compliance

This repo is `npx skills`-compatible, published via `skills.sh` (`piplupjs/skills`). Skills: `code-spacing`, `coding-principles`, `write-react-code`, `react-project-structure`, `tanstack-start-project-structure`, `choose-ui-design`, `claude-delegate-and-budget`, `capture-agent-learnings`, `write-shell-commands`, `escape-stuck-tasks`, `audit-agent-instructions`, `claude-mine-session-history`, `verify-before-done`, `speed-up-agent-checks`, `define-agent-roles`, `animate-ui`, `polish-ui`, `make-ui-accessible`, `stress-test-ui`, `compare-ui-variants`, `remember-ui-decisions`, `review-ui`.

**Frontmatter (required + recommended):**
- `name`: kebab-case, must match folder name exactly
- `description`: 1–3 sentences, sentence 1 = WHAT, sentence 2 = WHEN with `Use when...` and quoted user phrases (max 1024 chars). Dense triggers: `"cramped"`, `"clean code"`, `DRY/SOLID` etc.
- `when_to_use: |` — 4–5 bullets (natural triggers + `Do NOT use for:` boundary). Supported by Claude Code/Codex/OpenClaw; improves activation beyond description alone
- `license: MIT` + `metadata: {author: piplupjs, version: "1.0.0"}` — for skills.sh discoverability (Vercel template parity)

**Body (Vercel guidelines: Be specific. Include examples. Use numbered steps. Set boundaries. Keep focused):**
- Start with Workflow numbered steps (generate → pass → review)
- 1–2 concrete before/after code examples per skill
- Tables for scannability (declaration spacing, SOLID, heuristics)
- Boundaries: explicit `Do NOT use for` in `when_to_use` + body
- Keep focused: one domain per skill, <5000 chars body, imperative voice
- Anchor: a `## Anchor` section before `How to Use` holds the one-line rule the skill offers to add to the installing project's instruction file (ask once, add only on a yes). `npx skills` has no install hook and no always-on field, so a line in AGENTS.md is the only way a skill is loaded in every session

**Multi-file rules (Vercel `react-best-practices` layout):** a skill made of independent rules (e.g. `write-react-code`) keeps `SKILL.md` as the index (workflow, priority table, one-line quick reference, how to use) and puts each rule in `rules/<prefix>-<name>.md` with frontmatter (`title`, `impact`, `impactDescription`, `tags`) and Incorrect/Correct examples. `rules/_sections.md` defines sections, prefixes, and impact; `rules/_template.md` is the starting point for new rules. A lookup table that would push `SKILL.md` past the body limit goes in `rules/_<name>.md` (no frontmatter, not a rule) with a one-line pointer from `SKILL.md`, e.g. `claude-delegate-and-budget/rules/_claude-code-mapping.md`. No compiled `AGENTS.md` inside the skill (no build step to keep it in sync).

**Plugin:** `.claude-plugin/` ships all of `skills/` as the Claude Code plugin `piplupjs`; new skills are picked up from the folder. Leave `version` out of `plugin.json`: without it each commit counts as an update, and a forgotten bump would leave plugin users on old skills.

**Validation:** run `python scripts/validate-skills.py` before committing; it checks name vs folder, description and body limits, `---` delimiters, `when_to_use` boundary, Anchor placement, README install line, section and anchor line, this skills list, the plugin manifests, and that every rule file and Quick Reference entry match. Enable it as a pre-commit hook once per clone with `git config core.hooksPath .githooks`. Add a check to the script instead of a line here when a new convention can be tested.

**README:** Install section must list `npx skills add piplupjs/skills --skill <name>` for each skill + `--list` hint. The "Keep a skill from being skipped" section must list each skill's anchor line, identical to the one in its `SKILL.md`.
