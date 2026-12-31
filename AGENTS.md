# frontend application easylang_fe (MyWords)

Spaced-repetition frontend: users add a word/phrase and review it on days 1, 3, 7, and 30. Product site: https://mywords.pro. Package manager is Yarn. Node >= 22.

## AI agents

Canonical specialized agents and shared AI instructions live in `ai/`. Native Cursor, Claude Code, and Codex agent files are generated — edit `ai/`, then run `yarn agents:generate`. See `ai/README.md`.

## Commands

```bash
yarn dev
yarn format
yarn lint
yarn typecheck
yarn run check
yarn build
```

Do not add npm/pnpm lockfiles. Do not commit unless asked.

Commit subjects use a Conventional Commits prefix so Release Please (`.github/releases/easylang_fe.json`) can changelog and bump. Prefer `feat` over `feature`. Incompatible changes use `feat!:` or a `BREAKING CHANGE` footer (major).

Minor (New Features):

- `feat` / `feature` — new capability

Patch (visible in changelog):

- `fix` — bug fix
- `perf` — performance improvement
- `revert` — revert a prior commit
- `docs` — documentation only
- `style` — formatting / presentation with no behavior change
- `refactor` — restructuring with no behavior change
- `ci` — CI configuration

Hidden (no changelog entry; do not open a release alone):

- `chore` — maintenance
- `test` — tests only
- `build` — build system

## Verification

Before opening or updating a PR, run `yarn run check` (lint, format, and typecheck). Fix the errors your change introduced and report the result in the PR description.

If an error existed before your change, report it and leave unrelated code unchanged.

UI changes also need the browser pass described in Code style.

## Product constraints

- Add Word (`/myapp/add-word`) must stay fast. Do not add blocking work, large client bundles, or extra round-trips on that page.
- Always check the mobile layout. Primary UI is a phone-sized PWA.

## Layout

- `src/app/` — App Router pages. Keep them thin wrappers; put UI in `src/features/`.
- `src/features/` — page features, colocated slices and CSS.
- `src/components/` — shared UI.
- `src/api/` — axios instance and RTK Query APIs. Browser calls `/api/...`; Next rewrites to `API_HOST`.
- `src/store/` — Redux store. Use `useAppDispatch` / `useAppSelector` from `src/store/hooks.ts`.
- `src/config/routes.ts` — path constants. Use these instead of hardcoded strings.
- `src/proxy.ts` — Next.js request proxy (not `middleware.ts`). Matcher is `/myapp/:path*`; it sets `x-current-path`.
- Auth redirects live in `src/app/actions.ts` (`getAuthInfo`). `/myapp/*` is private.

## Stack conventions

- TypeScript, path alias `@/*` → `src/*`.
- PrimeReact for most controls, Tailwind for layout. Merge classes with `twMerge`. NextUI is already in the project; do not add another UI kit.
- Forms: `react-final-form` plus existing fields in `src/components/Form*`.
- Mutations: RTK `createAsyncThunk` + axios, then toast via `addSuccessMessage` / `addErrorMessage` from `messagesBarSlice`. List reads for dictionary tabs: RTK Query in `src/api/queries/wordQueries.ts`.
- Client pages that need hooks/state: `'use client'`. Server actions stay in `src/app/actions.ts`.
- When the change uses the App Router, a Server Component, a route handler, or `src/proxy.ts`, read the matching guide under `node_modules/next/dist/docs/` before writing code. Otherwise leave those docs unread.

## Code style

- Match neighboring files. Do not add libraries unless asked.
- Do not add comments to code.
- Biome: single quotes, semicolons, trailing commas, 2-space indent.
- After UI changes, exercise the flow in the browser (desktop and a mobile viewport). A screenshot is not enough.

## Cursor Cloud specific instructions

If `node_modules` is missing or `yarn.lock` has changed, run `yarn install --frozen-lockfile` before running checks.
