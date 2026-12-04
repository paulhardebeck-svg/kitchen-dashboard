# Kitchen Dashboard

A React + Vite (JavaScript) family dashboard for a kitchen wall monitor. See `BRIEF.md` for scope.

## Conventions

- **Plain CSS only.** No UI libraries, CSS frameworks or CSS-in-JS. Styles live in `src/index.css`.
- **One component per file** in `src/components/`, named after the component (e.g. `ChoresPanel.jsx`).
- **Small commits.** One logical change per commit, with a clear message.
- **No secrets in code.** No API keys, tokens or personal calendar URLs committed to the repo.
- **Readable from 10 feet.** Keep text large and contrast high; test at wall-monitor size.

## Commands

- `npm run dev` — start the dev server (app is served under `/kitchen-dashboard/`)
- `npm run build` — production build to `dist/`
- `npm run lint` — lint with oxlint

## Deployment

GitHub Pages at `/kitchen-dashboard/` (set via `base` in `vite.config.js`).
