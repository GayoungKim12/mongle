# Project Structure Rules

- app/ directory must contain ONLY routing logic
- No business logic inside page.tsx
- Components must be placed correctly:
  - UI only → components/ui
  - Page-only → components/pages
  - Reusable → components/features

- If component is used in multiple pages → MUST be in features

- Files over 300 lines MUST be split
