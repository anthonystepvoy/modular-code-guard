# CLAUDE.md

## Architecture guardrails

- Keep files focused and maintainable.
- Do not create monolithic files.
- Before non-trivial changes, plan where code should live.
- Keep routes/pages thin.
- Put UI in components.
- Put reusable React behavior in hooks.
- Put API, SDK, database, auth, and external calls in services or lib.
- Put pure helpers in utils.
- Put TypeScript contracts in types.
- Put validation in schemas.
- Keep MCP server/client/tool logic separate from UI.
- Follow the existing project structure before creating new folders.

## File size guidance

- 150 lines: check responsibility.
- 250 lines: consider splitting mixed concerns.
- 400 lines: strongly prefer splitting.
- 800+ lines: propose a refactor plan before adding more code.
- 1500+ lines: refactor incrementally and preserve behavior.

## Refactor safety

- Do not rewrite large files from scratch.
- Extract one responsibility at a time.
- Preserve behavior unless explicitly asked to change it.
- Run lint, typecheck, tests, or build when available.
