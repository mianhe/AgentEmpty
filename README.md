# AgentEmpty

A small, modern **Vite + React + TypeScript** task board demo used to set up and
validate the Cloud Agent development environment for this repository.

## Requirements

- Node.js 20+ (developed and tested on Node 22)
- npm 10+

## Getting started

```bash
npm install      # install dependencies (creates node_modules/)
npm run dev      # start the dev server at http://localhost:5173
```

## Available scripts

| Script            | Description                                       |
| ----------------- | ------------------------------------------------- |
| `npm run dev`     | Start the Vite dev server on port 5173.           |
| `npm run build`   | Type-check (`tsc -b`) and build for production.    |
| `npm run preview` | Preview the production build on port 4173.         |
| `npm run lint`    | Run ESLint over the project.                       |
| `npm test`        | Run the Vitest unit/component test suite once.     |

## Project layout

```
.
├── index.html            # Vite entry HTML
├── src/
│   ├── main.tsx          # React entry point
│   ├── App.tsx           # Task Board UI
│   ├── tasks.ts          # Pure task logic (unit tested)
│   ├── tasks.test.ts     # Unit tests for task logic
│   ├── App.test.tsx      # Component tests for the UI
│   └── test/setup.ts     # Testing Library setup
├── vite.config.ts        # Vite + Vitest config
└── .cursor/environment.json  # Cloud Agent environment config
```

## Cloud Agent environment

The environment is defined in [`.cursor/environment.json`](.cursor/environment.json):

- **install:** `npm ci` — installs dependencies from the committed lockfile.
- **terminals:** a `dev` terminal running `npm run dev` so the app is served on
  port 5173 whenever an agent starts.
