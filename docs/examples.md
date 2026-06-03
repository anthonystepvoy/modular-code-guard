# Examples

Use these prompts when you want the agent to apply modular-code-guard.

```txt
Use modular-code-guard while building this feature.
```

```txt
Refactor this 2000-line file using modular-code-guard. Preserve behavior.
```

```txt
Before coding, apply modular-code-guard and propose the file structure.
```

```txt
Audit this repo for files that violate modular-code-guard principles.
```

## Feature prompt

```txt
Build the billing settings page. Use modular-code-guard. Keep the route thin, put UI in components, API calls in services, shared contracts in types, and validation in schemas.
```

## Refactor prompt

```txt
This page has grown too large. Use modular-code-guard to extract types, utilities, services, hooks, and presentational components. Preserve behavior and run available validation.
```

## MCP prompt

```txt
Add an MCP tool for searching project docs. Use modular-code-guard and keep MCP tool definitions, schemas, and execution logic separate from UI components.
```
