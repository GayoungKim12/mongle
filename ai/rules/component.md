# Component Rules

- One component per file: a single .tsx file must export exactly one component
- UI components MUST NOT import domain types (Product, Order, etc)
- If component has business logic → DO NOT place in ui/
- Props count:
  - 8+ props → consider splitting

- Page components:
  - should be composition only
  - avoid heavy logic
