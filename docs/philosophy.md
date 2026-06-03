# Philosophy

modular-code-guard is a lightweight guardrail for AI coding agents. It exists because agents can write useful code quickly, but they often place too much logic into one file.

## Lightweight guardrails

The skill asks for a small amount of structure before non-trivial coding. It does not require a full design document, a new framework, or a strict folder hierarchy.

The useful habit is simple: decide where UI, state, external calls, validation, types, utilities, and MCP tooling should live before adding code.

## Non-invasive by default

The skill should adapt to the project it is working in. If a repo already has clear conventions, follow them. If the structure is minimal but consistent, keep it minimal.

New folders are useful only when they reduce confusion. They are not useful when they create empty architecture.

## Adapt to local structure

Every codebase has local rules: naming, folder layout, framework conventions, testing style, and build constraints. modular-code-guard should inspect those patterns before creating files.

If the project uses feature folders, prefer feature folders. If it uses top-level shared directories, fit into that. If it is a small app, avoid splitting it into more layers than it needs.

## Avoid giant files

Large files are not automatically bad, but files that mix unrelated concerns become hard to reason about. The skill treats line count as a signal, not a final judgment.

A 300-line parser with one clear purpose can be acceptable. A 120-line component that contains UI, fetching, validation, formatting, and workflow logic may already need separation.

## Avoid over-engineering

Splitting code can go too far. A project with dozens of tiny files and unclear ownership can be just as hard to maintain as one giant file.

The goal is not maximum abstraction. The goal is clear responsibility.

## Useful for AI coding agents

Human developers often notice when a file is becoming too large. AI coding agents need explicit reminders because they optimize for completing the immediate task.

modular-code-guard gives the agent a practical checkpoint: keep the current change maintainable, preserve behavior during refactors, and avoid hiding architecture changes inside small fixes.
