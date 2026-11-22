# AGENTS.md

## Project Overview

This repository contains only the Taskm React frontend. The Express API,
PostgreSQL database, Prisma schema, migrations, and Docker infrastructure are
maintained and deployed separately.

## Technology Stack

- React 18
- TypeScript
- Vite
- React Router
- Axios
- Playwright
- Tailwind-style custom CSS

## General Guidelines

- Inspect the existing codebase before making changes.
- Keep changes focused on frontend behavior and presentation.
- Use functional React components and React Hooks.
- Keep components reusable and separate business logic from UI.
- Preserve loading, error, and empty states.
- Validate user inputs before submitting API requests.
- Do not add backend, database, Prisma, or server dependencies.
- Never commit secrets or environment files.

## API Integration

- Configure the public API with `VITE_API_URL`.
- Use the shared Axios client in `src/api.ts`.
- Local Vite proxy settings belong in `vite.config.ts`.
- Do not assume backend implementation details without verifying the API contract.

## Testing

- Use Playwright for end-to-end frontend tests.
- Run `npm run build` after frontend changes.
- Run focused tests with `npm run test:e2e` when the required API is available.
- Never claim tests passed unless they were actually executed.
