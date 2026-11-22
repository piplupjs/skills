---
title: Never Kill a Process That Is Mid-Write
impact: HIGH
impactDescription: a killed migration or publish leaves a half-applied state that no retry repairs
tags: escape, safety, migrations, irreversible, ask
---

## Never Kill a Process That Is Mid-Write

**Impact: HIGH (a killed migration or publish leaves a half-applied state that no retry repairs)**

Most hung commands are safe to stop: running them again costs time and nothing else. A few are worse killed than waited for, because what they have half-done stays half-done.

| Safe to stop and rerun | Stop only with the user's word |
|------------------------|--------------------------------|
| Tests, linters, type-checks, builds | A database migration or bulk data script |
| Dev servers, watchers, log tails | `git rebase`, `merge`, `gc`, `filter-repo` in progress |
| `npm` / `pnpm` / `pip` install | A package publish or a release script |
| A read-only query or a download | `terraform apply`, a deploy, anything changing shared infrastructure |
| A poll loop | A disk, backup, or sync operation |

For the right-hand column, when it looks stalled:

1. **Inspect, read-only**: its output, its process, what it holds (`detect-progress-by-evidence`). Many of these are silent for minutes by design.
2. **Extend the budget once.**
3. **Ask the user**, with the evidence: what it is, how long it has run, its last line, and what stopping it would leave behind.
4. **In an unattended run, leave it running.** Start nothing that depends on it, finish what is independent, and put it at the top of the report.

Stopping it is the irreversible action here, not waiting.

**Incorrect (a stalled migration treated like a stalled test run):**

```text
pnpm db:migrate has printed nothing for 4 min. Stopping it and running it again.
Stop(task="b3")
Shell(command="pnpm db:migrate")       -> error: relation "invoices_v2" already exists
```

**Correct (inspect, then hand the decision over with the evidence):**

```text
Shell(command="tail -n 5 <task output>")    -> "Applying 0042_backfill_invoices ..."
Shell(command="ps -o pid,etime,time -p 5120") -> alive, CPU time rising
"The migration has been on 0042_backfill_invoices for 6 minutes. The process is alive and
using CPU, so it is probably working through the backfill, not stuck. I have not stopped it:
stopping mid-migration would leave invoices_v2 half-filled. I will keep working on the API
changes that do not need the new table. Tell me if you want it stopped."
```
