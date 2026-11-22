# Taskm Frontend

React and Vite frontend for Taskm. It connects to a separately deployed Taskm API.

## Technology

- React 18
- TypeScript
- Vite
- React Router
- Axios

## Local setup

Requirements:
- Node.js 18+
- A running Taskm API

Install and start:

```bash
npm install
npm run dev
```

By default, Vite proxies `/api` to `http://127.0.0.1:3001`. Set
`VITE_API_PROXY_TARGET` in `.env.local` to change the local API target.

For an API deployed on another platform, set `VITE_API_URL` at build time:

```env
VITE_API_URL=https://api.example.com/api
```

Copy `.env.example` to `.env.local` for the available frontend settings.

## Scripts

```bash
npm run dev       # start the Vite development server
npm run build     # type-check and build for production
npm run preview   # preview the production build
npm run test:e2e  # run the Playwright frontend tests
```

## End-to-end tests

The E2E suite requires an accessible frontend and API. Configure
`PLAYWRIGHT_BASE_URL` when testing a deployed frontend:

```bash
npx playwright install chromium firefox webkit
npm run test:e2e
```

Optional `E2E_USER_EMAIL` and `E2E_USER_PASSWORD` values reuse an existing test
account. Otherwise, the suite creates disposable accounts through the API.

## Project structure

```text
src/
  App.tsx          # Dashboard and task workflows
  LoginPage.tsx    # Sign-in screen
  RegisterPage.tsx # Registration screen
  api.ts           # Axios API client
  main.tsx         # React bootstrap
tests/             # Playwright end-to-end tests
DESIGN-cal.md      # UI design reference
```
