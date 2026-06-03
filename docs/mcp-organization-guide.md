# MCP Organization Guide

Model Context Protocol code should not be mixed directly into UI components. MCP server setup, client setup, tool definitions, schemas, execution logic, and UI rendering have different responsibilities.

## Dedicated MCP structure

Use a top-level MCP area when MCP is a cross-cutting part of the app:

```txt
src/
  mcp/
    servers/
    clients/
    tools/
    schemas/
    types/
    utils/
```

## Feature-scoped MCP structure

Use feature-scoped MCP folders when the tooling belongs to one feature:

```txt
src/
  features/
    assistant/
      mcp/
        tools/
        clients/
        schemas/
        types/
        utils/
      components/
      hooks/
```

## What goes where

- `servers/`: MCP server creation, registration, and lifecycle setup.
- `clients/`: MCP client setup and connection handling.
- `tools/`: tool definitions and tool execution functions.
- `schemas/`: runtime validation for tool inputs and outputs.
- `types/`: TypeScript contracts for MCP requests, responses, and tool metadata.
- `utils/`: pure helpers used by MCP code.

## Avoid mixing UI and MCP tooling

Bad:

```txt
AssistantPanel.tsx
```

containing UI, MCP client setup, tool definitions, schema validation, tool execution, and message rendering in one file.

Better:

```txt
features/assistant/
  components/
    AssistantPanel.tsx
  hooks/
    useAssistantMessages.ts
  mcp/
    clients/
      assistantMcpClient.ts
    tools/
      searchDocsTool.ts
    schemas/
      searchDocs.schema.ts
    types/
      assistantMcp.types.ts
```

The UI should call a hook or service. The MCP tool code should stay isolated and testable.
