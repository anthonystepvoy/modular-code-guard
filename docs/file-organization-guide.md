# File Organization Guide

This guide explains common code locations without forcing one folder structure.

## Component vs module

A component is UI. It answers: what appears on screen?

A module is a feature or domain area. It answers: what part of the system does this belong to?

For example, `DashboardStats.tsx` is a component. `features/dashboard/` is a module that may contain dashboard components, hooks, services, schemas, types, and utilities.

## Hook vs service

A hook contains reusable React state or behavior. It may coordinate state, effects, memoized values, event handlers, and component-facing behavior.

A service handles external communication or integration logic: API calls, database access, SDK calls, auth clients, backend requests, or third-party clients.

If it calls `fetch`, `axios`, a database client, or an SDK, it probably belongs in a service or lib file. If it manages reusable React behavior, it probably belongs in a hook.

## Service vs utility

A service can have side effects and external dependencies.

A utility should be pure reusable logic with no UI and no side effects. Formatters, calculations, simple transformers, and small predicates are usually utilities.

## Schema vs type

A schema validates data at runtime, often with Zod, Yup, Valibot, or similar.

A type describes data at compile time. TypeScript interfaces, types, DTOs, enums, and shared contracts belong in type files.

Schemas and types often relate to each other, but they serve different purposes. Keep validation contracts visible instead of hiding them inside UI files.

## Shared vs feature-specific code

Prefer feature-specific placement when code is only used by one feature. This keeps ownership clear and avoids a generic shared folder full of unrelated helpers.

Move code to shared, lib, or top-level folders when it is genuinely reused across features or represents a cross-cutting integration.

## React

```txt
src/
  components/
  hooks/
  services/
  utils/
  types/
  schemas/
```

This works for smaller React apps.

## Next.js

```txt
src/
  app/
  components/
  features/
    dashboard/
      components/
      hooks/
      services/
      types/
      utils/
  lib/
```

Routes and pages should mostly compose feature modules and components.

## Node

```txt
src/
  modules/
    users/
      controller.ts
      service.ts
      repository.ts
      schema.ts
      types.ts
  lib/
  config/
  middleware/
```

Domain modules help keep controllers, services, repositories, schemas, and types close to the feature they support.

## Full-stack apps

```txt
src/
  app/
  features/
    billing/
      components/
      hooks/
      services/
      schemas/
      types/
      utils/
  server/
    modules/
  lib/
```

Keep client UI, server logic, validation, and shared contracts separated enough that each file has a clear purpose.
