---
title: Test at the Narrowest Boundary
impact: MEDIUM
impactDescription: logic that can only be tested through the app makes every small change an integration run
tags: design, unit, pure-functions, testability
---

## Test at the Narrowest Boundary

**Impact: MEDIUM (logic that can only be tested through the app makes every small change an integration run)**

If the only way to check a pricing rule is to start the server, log in, and click through checkout, every change to it costs an E2E run. Keep decisions in plain functions that take data and return data, and keep the framework, database, and network at the edges. The rule is then checked by a test that runs in milliseconds, and the slow integration test only checks the wiring.

Do this when you touch the code anyway; do not refactor a module only to make one test faster. When a check is slow because the logic is buried, name that as the cause in the report.

**Incorrect (logic inside the handler):**

```ts
app.post("/cart/total", async (req, res) => {
  const items = await db.items.find(req.body.ids)
  let total = items.reduce((sum, i) => sum + i.price * i.qty, 0)
  if (total > 100) total *= 0.9
  res.json({ total })
})
```

**Correct (the rule tested on its own):**

```ts
export function cartTotal(items: Item[]): number {
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0)

  return total > 100 ? total * 0.9 : total
}

app.post("/cart/total", async (req, res) => {
  res.json({ total: cartTotal(await db.items.find(req.body.ids)) })
})
```
