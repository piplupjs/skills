# Fast Commands by Tool

A lookup table, not a rule. Check each flag against the version the project uses (`<tool> --help`) before writing it into the instruction file.

## One test, related tests, failed first

| Tool | One test | Related or changed | Failed first, stop early |
|------|----------|--------------------|--------------------------|
| Vitest | `vitest run src/a.test.ts -t "name"` | `vitest related src/a.ts --run`, `vitest run --changed` | `--bail 1` |
| Jest | `jest src/a.test.ts -t "name"` | `jest --findRelatedTests src/a.ts`, `jest --onlyChanged` | `--onlyFailures`, `--bail` |
| pytest | `pytest tests/test_a.py::test_name` | `pytest --testmon` (pytest-testmon) | `--lf` or `--ff`, `-x` |
| Go | `go test ./pkg/a -run TestName` | `go test` on the changed packages; results are cached | `-failfast` |
| Cargo | `cargo test name` | the changed crate: `cargo test -p crate` | `cargo nextest run` stops on first failure |
| Playwright | `playwright test e2e/a.spec.ts:42` | `--grep @smoke` | `--last-failed`, `-x` |
| Monorepo | one package's script | `nx affected -t test`, `turbo run test --filter=...[HEAD^1]` | the runner's own bail flag |

## Quiet output

| Tool | Flag |
|------|------|
| Vitest | `--reporter=dot` |
| Jest | `--silent` |
| pytest | `-q --tb=short` |
| Playwright | `--reporter=line` |
| Go | default output; avoid `-v` |

## Incremental and watch

| Check | Incremental | Watch |
|-------|-------------|-------|
| TypeScript | `tsc -b` with `"incremental": true` | `tsc -b -w`, or `tsc --noEmit --watch` |
| Python types | `dmypy run` (mypy daemon) | `pyright --watch` |
| Rust | `cargo check` instead of `cargo build` | `bacon` or `cargo watch -x check` |
| Vitest | n/a | `vitest` (watch by default) |
| Jest | n/a | `jest --watch` |
| pytest | n/a | `ptw` (pytest-watch) |

## Warm environment

| Need | Option |
|------|--------|
| Playwright reuses a running app | `webServer: { reuseExistingServer: true }` |
| Playwright skips login per test | save `storageState` once in a setup project |
| Postgres per test without migrating | `CREATE DATABASE t TEMPLATE app_template` |
| Containers kept between runs | Testcontainers reuse (`testcontainers.reuse.enable=true`) |
| DB state reset per test | a transaction per test, rolled back |
