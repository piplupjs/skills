# Non-Interactive Flags

The form of each command that cannot stop to ask, page, or open an editor. This is a lookup table, not a rule; `bound-no-prompts` says when to use it. For a tool that is not listed, read its `--help` for `--yes`, `--no-input`, `--batch`, or `--non-interactive`.

| Tool | Hangs on | Use |
|------|----------|-----|
| Any | Prompts, watch mode, spinners | `CI=true` in the environment |
| `git commit`, `merge`, `revert` | An editor for the message | `git commit -m "..."`, `git merge --no-edit`, `git revert --no-edit` |
| `git rebase -i` | An editor for the todo list | Avoid; for autosquash only: `GIT_SEQUENCE_EDITOR=true git rebase -i --autosquash <base>` |
| `git log`, `diff`, `show` | A pager | `git --no-pager log -n 20`, or `GIT_PAGER=cat` |
| `git fetch`, `push`, `clone` | A username or password prompt | `GIT_TERMINAL_PROMPT=0` (fails instead of asking) |
| `gh` | Prompts, a pager | `GH_PROMPT_DISABLED=1`, `GH_PAGER=cat`; give `--title` and `--body` to `gh pr create` |
| `ssh`, `scp` | A password, a host-key question | `-o BatchMode=yes -o ConnectTimeout=10`; accepting a new host key is the user's call |
| `sudo` | A password | `sudo -n` (fails instead of asking), then hand the command to the user |
| `npx` | `Ok to proceed? (y)` on first use | `npx --yes <pkg>` |
| `npm init`, scaffolders | A questionnaire | `npm init -y`; the scaffolder's own `--yes` or `--defaults`, with every option passed as a flag |
| `apt-get` | `Do you want to continue? [Y/n]` | `DEBIAN_FRONTEND=noninteractive apt-get install -y <pkg>` |
| `pip` | Credential or confirmation prompts | `pip install --no-input <pkg>`; `pip uninstall -y <pkg>` |
| `jest` | Watch mode | `jest --ci --watchAll=false` |
| `vitest` | Watch mode | `vitest run` |
| `react-scripts test` | Watch mode | `CI=true` |
| `playwright test` | The HTML report server after a failure | `PLAYWRIGHT_HTML_OPEN=never`, or `--reporter=line` |
| `cypress` | The app window | `cypress run`, never `cypress open` |
| `tsc`, bundlers | Watch mode | No `--watch`; `build`, not `dev` |
| `docker compose up` | Attached logs | `docker compose up -d`; `docker compose logs --tail 50` without `-f` |
| `docker run`, `exec` | A terminal | No `-it`; pass the command: `docker exec <c> sh -c "..."` |
| `psql` | A password, a pager, the REPL | `psql -X -w -P pager=off -c "..."` or `-f file.sql` |
| `mysql` | The REPL | `mysql --batch -e "..."` |
| `python`, `node`, `irb` | The REPL when given no script | Always pass a file, or `-c` / `-e` with a short expression |
| `terraform` | Variable and approval prompts | `-input=false`; `-auto-approve` only with the user's word |
| `aws` | A pager | `--no-cli-pager`, or `AWS_PAGER=""` |
| `systemctl`, `journalctl` | A pager | `--no-pager` |
| `less`, `more`, `man` | A pager | `cat`, `head`, or `<cmd> --help` |
| `rm`, `cp`, `mv` | `-i` confirmation (often an alias) | `command rm <file>`; in PowerShell `-Confirm:$false` |
| PowerShell cmdlets | `Confirm` and credential dialogs | Start with `-NonInteractive`; pass `-Confirm:$false` or `-Force` per cmdlet |

A flag that says yes on the user's behalf (`-y`, `--force`, `-auto-approve`, `-Confirm:$false`) removes the hang and the safeguard together. Use it where the action is one the user already asked for; where it is not, the prompt was the point, and the command goes to the user.
