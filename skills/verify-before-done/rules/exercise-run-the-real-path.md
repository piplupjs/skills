---
title: Run the Changed Path End to End
impact: CRITICAL
impactDescription: each part can pass alone while the chain from input to output is broken
tags: exercise, cli, api, ui, end-to-end
---

## Run the Changed Path End to End

**Impact: CRITICAL (each part can pass alone while the chain from input to output is broken)**

Drive the change the way a user reaches it, and follow the data from input to output.

- **CLI or script**: run it with realistic arguments; read stdout, stderr, and any files it writes.
- **API**: call the endpoint; check status, body, and the side effect (the row written, the message sent).
- **UI**: start the app, load the page, do the action, and look at the result. Take a screenshot when the tools allow; a component that renders in a unit test can still be hidden, unstyled, or unreachable.
- **Integration**: exercise the whole path between the two systems, not each side with the other mocked.
- **Config or infra**: make the tool read it: a dry run, a `plan`, a reload, a restart.

Run servers and other long steps with a deadline (see `escape-stuck-tasks`), and stop what you started.

**Incorrect (each half checked alone):**

```text
The new webhook handler passes its unit test with a mocked queue.
The queue consumer passes its unit test with a hand-built message. Reported done.
```

**Correct (the chain):**

```text
Started the app and the worker, sent `curl -X POST localhost:3000/hooks/stripe -d @fixtures/paid.json`,
saw the worker log "order 991 marked paid", and `select status from orders where id=991` returned paid.
```
