# React/Next Dashboard Example

This example shows the core modular-code-guard idea without a huge fake file.

The `before/` version mixes several responsibilities in one page:

- Inline types
- Inline fake API call
- Inline formatting utility
- Inline filter state
- Inline table rendering

The `after/` version separates the same behavior into:

- Page composition
- Components
- Hooks
- Service
- Types
- Utility

The goal is not to force this exact folder structure. The goal is to keep each file focused.
