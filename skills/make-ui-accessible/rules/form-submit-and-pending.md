---
title: Keep Submit Reachable While It Works
impact: HIGH
impactDescription: no dead button without a reason, no focus lost mid-request
tags: form, submit, pending
---

## Keep Submit Reachable While It Works

**Impact: HIGH (no dead button without a reason, no focus lost mid-request)**

- **Before**: do not disable submit until the form is valid. A dead button explains nothing; submit and show the errors.
- **During**: use `aria-disabled` and ignore repeat clicks. The native `disabled` attribute on the focused button drops focus. Keep the label and add the spinner beside it.
- **After**: announce success politely; on failure, move focus to the first invalid field.

**Incorrect:**

```tsx
<button disabled={!isValid || isPending}>{isPending ? <Spinner /> : "Save"}</button>
```

**Correct:**

```tsx
<button
  type="submit"
  aria-disabled={isPending}
  onClick={(event) => isPending && event.preventDefault()}
>
  {isPending && <Spinner aria-hidden="true" />}
  Save
</button>
```

Guard the submit handler as well: Enter in a field can submit without a click on the button.
