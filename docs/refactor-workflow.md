# Refactor Workflow

This workflow is for safely splitting a large file, including a 2000-line file, without changing behavior by accident.

## 1. Inspect first

Read the file and identify responsibilities:

- UI rendering
- Local state
- Effects and data loading
- API calls
- Validation
- Types
- Constants
- Formatting and calculations
- Business rules
- MCP server, client, or tool logic

Do not rewrite the file from scratch unless explicitly asked.

## 2. Create a short extraction plan

Keep the plan concrete:

```txt
Architecture plan:
- Files to create
- Files to modify
- Logic location
- UI location
- API/service location
- Types/schemas location
- Risks
- Validation command to run
```

## 3. Extract in a safe order

Start with low-risk code:

1. Types, constants, and pure utilities.
2. Services and external calls.
3. Hooks and reusable behavior.
4. Presentational components.
5. A thin page, route, screen, or container.

This order reduces the chance of changing runtime behavior while moving code.

## 4. Rewire imports and paths

Moving code is the most common source of accidental breakage, even when the logic is untouched. After each extracted file:

- Update every importer of a moved symbol; leave no file pointing at the old location.
- Fix relative paths that change with folder depth. Moving a file one level deeper turns `../../assets` into `../../../assets`; asset and module `require()`/`import` paths break silently.
- Re-export through a barrel (`index.ts`) so existing call sites keep their import path instead of editing many callers.
- Watch for circular imports. Put a helper shared by the original file and a new sibling in a leaf module that imports neither back.
- Run typecheck and lint after each file, not only at the end, so a broken import surfaces immediately.

## 5. Preserve behavior

Keep names, props, return values, and public APIs stable unless the task explicitly asks for behavior changes.

Avoid combining a structural refactor with a product change. If a bug fix is needed, make it clear where behavior changed and why.

## 6. Validate after meaningful steps

Run what the project provides:

- Typecheck
- Lint
- Unit tests
- Integration tests
- Build

If validation is unavailable or fails for unrelated reasons, summarize that clearly.

## 7. Keep the original file working

The original large file should become a thin composition layer over time. It may still import the extracted pieces, pass data, and coordinate the page or screen.

Avoid moving everything at once when the file is high-risk.

## 8. Summarize the refactor

At the end, report:

- What moved
- Why it moved
- What validation ran
- Whether any file still needs future splitting
- Any behavior that changed intentionally
