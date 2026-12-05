---
title: Audit Skill Descriptions and Their Overlap with AGENTS.md
impact: MEDIUM
impactDescription: every installed skill's description is loaded each session, and overlapping skills fire at the wrong time
tags: judge, skills, description, overlap
---

## Audit Skill Descriptions and Their Overlap with AGENTS.md

**Impact: MEDIUM (every installed skill's description is loaded each session, and overlapping skills fire at the wrong time)**

For each skill installed in the project:

- **Description bloat**: cut what the agent can infer and keep the core purpose plus the distinctive triggers. A description that lists every synonym costs context in every session.
- **Overlap**: two skills, or a skill and an AGENTS.md section, cover the same ground. Point one at the other, or narrow each with a `Do NOT use for` boundary.
- **Contradiction**: a skill tells the agent to do what AGENTS.md forbids (`judge-ask-on-contradiction`).

Report findings on third-party skills, but edit only skills the project owns; changes to an installed copy are lost on the next update.

**Incorrect (triggers padded with what any agent would infer):**

```yaml
description: Helps with tests. Use when testing, writing tests, running tests, fixing tests, debugging tests, adding test cases, or when the user mentions tests, specs, coverage, QA, or quality.
```

**Correct (purpose plus the triggers that set it apart):**

```yaml
description: Writes Playwright end-to-end tests against the staging seed data. Use when the user asks for an "e2e test", a "Playwright spec", or to reproduce a bug in the browser.
```
