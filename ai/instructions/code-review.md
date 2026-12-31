# Code review criteria

## What to check

- **Task fit** — the change does what the original task asks, including its acceptance criteria.
- **Bugs** — wrong logic, broken callers, unhandled errors, race conditions, and regressions in existing behavior.
- **Edge cases** — empty, missing, duplicate, and invalid input, and failure paths.
- **Security** — access control, input validation, injection, exposed secrets, and leaked user data.
- **Scope** — unrelated edits, debug leftovers, and changes the task did not ask for.
- **Project rules** — the product constraints, conventions, and code style in `AGENTS.md`.

## Severity

- **Blocking:** unmet task requirements, bugs, security issues, violations of `AGENTS.md` constraints, and unrelated changes that alter behavior.
- **Optional:** readability, naming, small cleanups, and minor unrelated edits with no behavior impact.

Base each finding on code you read. Skip formatting issues that Biome already enforces.
