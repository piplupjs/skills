---
title: Quote the User, Redact the Secrets
impact: HIGH
impactDescription: paraphrased evidence cannot be checked; unredacted quotes leak secrets into the report and the repo
tags: filter, evidence, quotes, privacy, redaction
---

## Quote the User, Redact the Secrets

**Impact: HIGH (paraphrased evidence cannot be checked; unredacted quotes leak secrets into the report and the repo)**

The user's own words carry the most signal about what matters to them, and let them confirm the finding at a glance. For each finding, show one or two short quotes from the person's turns, with the session count.

- Quote the person, not the assistant. An assistant's summary of a correction is not evidence.
- Keep quotes short: the phrase that states the rule.
- Replace secrets, tokens, keys, passwords, emails, names of third parties, and internal URLs with `[redacted]`.
- Quotes go in the chat table only. The rule written to a file is a new imperative sentence (`capture-agent-learnings`), never pasted transcript text.

**Incorrect (paraphrase, then a raw quote committed):**

```markdown
- The user seems to prefer a different package manager.
- User said: "use pnpm, the token is npm_9f8a... anyway"
```

**Correct (short, redacted quote in the table; clean rule in the file):**

```text
Table:  Use pnpm | 3 sessions: "use pnpm not npm", "the token is [redacted], use pnpm"
File:   - **Packages**: use `pnpm`, never `npm`; the lockfile is `pnpm-lock.yaml`.
```
