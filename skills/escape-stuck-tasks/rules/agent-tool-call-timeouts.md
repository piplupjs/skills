---
title: After a Tool Call Times Out, Read the State Before Resending
impact: MEDIUM
impactDescription: in one measured setup, about a third of the tool results that mention a timeout came from browser tools, not the shell
tags: agent, mcp, browser, fetch, idempotency
---

## After a Tool Call Times Out, Read the State Before Resending

**Impact: MEDIUM (in one measured setup, about a third of the tool results that mention a timeout came from browser tools, not the shell)**

An MCP, browser, or fetch call usually has no timeout parameter: the agent cannot bound it from inside the call, and the harness's own limit can be far longer than is useful. What is left is how the call is shaped and what happens after it returns.

Before:

- **Ask for less per call.** One page, not ten; a narrow query, not a full export; one action per call when a batch has stalled before.
- **Know the harness limit** for that kind of call (`_claude-code-mapping.md`).

After a timeout or an error that says nothing came back:

1. **The action may have happened.** A timed-out click, form submit, message send, or record create can have gone through on the other side. Resending it blind makes a duplicate.
2. **Read the state with a cheap call**: the page text, a list, the record. Then decide.
3. **Change the form**: a smaller request, a reload, or another tool for the same data (an API or CLI instead of the page).
4. **Two timeouts on one step close that tool for the step** (`escape-two-strikes-then-reroute`).

If one server's calls hang again and again, tell the user that a per-server timeout would bound them, and where it is set. Suggest it; do not edit their configuration.

**Incorrect (the submit is resent; the order now exists twice):**

```text
browser.click("Place order")      -> timed out
browser.click("Place order")      -> ok
```

**Correct (state first; the first click had gone through):**

```text
browser.click("Place order")      -> timed out
browser.read_page()               -> "Order #1042 confirmed"
The click went through before the timeout. Nothing to resend.
```

**Incorrect (the same heavy query three times):**

```text
db.query("SELECT * FROM events")  -> timed out
db.query("SELECT * FROM events")  -> timed out
```

**Correct (smaller, then a different route):**

```text
db.query("SELECT * FROM events")                                         -> timed out
db.query("SELECT count(*) FROM events")                                  -> 48,210,113
db.query("SELECT * FROM events WHERE created_at > now() - interval '1 day' LIMIT 200")  -> ok
```
