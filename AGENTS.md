<!-- AGENTS.md is loaded into every single prompt. -->
# Frontend project rules

## Tech Stack
- React 19 + Typescript (strict mode) + Vite
- Stylinig: Inline CSS or CSS modules (no external UI libraries unless requested)

## Coding Standards
- Always use functional components with explicit Typescript `interface` definitions for props (never `type` for component props).
- Keep components modules under `src/components/`.
- Never leave `any` types or unused imports.
- After creating or editing Typescript files, always run `npx tsc --noEmit` to verify there are zero typescript errors.