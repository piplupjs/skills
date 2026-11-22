---
title: Run Nothing That Can Stop to Ask a Question
impact: MEDIUM
impactDescription: a prompt nobody can answer holds the call until the timeout; harnesses that close stdin turn it into a fast failure instead
tags: bound, prompts, stdin, pager, editor
---

## Run Nothing That Can Stop to Ask a Question

**Impact: MEDIUM (a prompt nobody can answer holds the call until the timeout; harnesses that close stdin turn it into a fast failure instead)**

An agent's shell has nobody at the keyboard. A command that asks `Ok to proceed? (y)`, opens an editor, or pages its output waits for input that will not come. Some harnesses close stdin, so the prompt fails at once; others leave it open and the call hangs. The flag is the only guard that works in both.

- **Pass the non-interactive flag up front**, not after the first hang. The table is in `_non-interactive-flags.md`; for a tool that is not in it, read `--help` for `--yes`, `--no-input`, `--batch`, or `--non-interactive`.
- **`CI=true`** in the environment turns off prompts, watch mode, and spinners in many tools at once.
- **No pager, no editor**: `git --no-pager`, `GIT_PAGER=cat`, `git commit -m`, `git merge --no-edit`.
- **Do not answer for the user.** A password, a passphrase, a 2FA code, a login in a browser, accepting a host key, or a confirmation to delete or overwrite is the user's. Ask them to run that command; do not pipe `yes` into it.

**Incorrect (each of these can stop and wait):**

```bash
npx prettier --check src
git commit
git log
sudo apt-get install jq
```

**Correct (flags up front; the one that needs a password goes to the user):**

```bash
npx --yes prettier --check src
git commit -m "Add retry to the fetch client"
git --no-pager log --oneline -n 20
sudo -n apt-get install -y jq
```

```text
sudo: a password is required
```

`sudo -n` fails instead of prompting. The next step is a message, not a retry: "Installing `jq` needs your password; please run `sudo apt-get install -y jq`."
