---
title: Label Every Field and Tie Errors to It
impact: HIGH
impactDescription: people know what to enter and exactly what to correct
tags: form, label, autocomplete, errors
---

## Label Every Field and Tie Errors to It

**Impact: HIGH (people know what to enter and exactly what to correct)**

**Incorrect:**

```tsx
<input placeholder="Email" />
<p className="text-red-500">Invalid</p>
```

**Correct:**

```tsx
<label htmlFor="email">Email</label>
<input
  id="email"
  name="email"
  type="email"
  autoComplete="email"
  aria-invalid={error ? true : undefined}
  aria-describedby={error ? "email-error" : undefined}
/>
{error && <p id="email-error">{error}</p>}
```

- A placeholder is an example, never the label: it disappears on the first keystroke.
- Fields about the user need a valid `autocomplete` value (1.3.5), and `type` or `inputMode` for the right phone keyboard.
- Never block paste, above all in password and code fields (3.3.8).
- Keep the text at 16 px on phones, or iOS Safari zooms the page.
- After a failed submit, focus the first invalid field and keep everything the user typed.
- Set `noValidate` on the form when you show your own errors.
