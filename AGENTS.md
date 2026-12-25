# AGENTS.md

## What this is

A Bun + TypeScript CLI app (weather). The repo is currently a `bun init` scaffold:
the real implementation lives in `index.ts` (the only source file, currently a
placeholder) and the target behavior is specified in `README.md` (in Spanish).

## Commands

- Install deps: `bun install` (lockfile is `bun.lock` — do not use npm/yarn/pnpm)
- Typecheck: `bun run typecheck` (runs `bun check`)
- Run: `bun run index.ts` or `bun index.ts`
- No lint, formatter, or test suite is configured yet. If you add tests, use
  `bun test` (built into Bun; no extra config needed).

## Build / output

- Goal (per README): ship a single executable binary. Use
  `bun build ./index.ts --compile` when a binary is needed; `out/` and `dist/`
  are gitignored output dirs.

## Spec notes (from README)

- Two-step HTTP flow against OpenMeteo (no API key required):
  1. Geocode the city: `https://geocoding-api.open-meteo.com/v1/search?name=<city>&count=1&language=es&format=json`
  2. Forecast with the returned lat/lon: `https://api.open-meteo.com/v1/forecast?latitude=..&longitude=..&current=temperature_2m`
- Required menu features: default city, list all saved cities, add city,
  delete city, set default city, temperature unit setting (°C), exit.
  See the sample menu in `README.md`.
- README and any user-facing menu text are in **Spanish**; keep new user-facing
  strings consistent with that.

## TypeScript config gotchas

- `noUncheckedIndexedAccess` and `strict` are on — array/record indexing needs
  narrowing before use.
- `verbatimModuleSyntax` is on: use `import type { .. }` for type-only imports.
- `allowImportingTsExtensions` is on: imports may include `.ts` extensions.
- `noEmit` is on; Bun runs TS directly, there is no build step for dev.
