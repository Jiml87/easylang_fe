# Spec workflow (frontend)

This workflow writes three files for the requested change and stops. Implementation starts only when the user asks to execute the tasks.

## Steps

1. Read `AGENTS.md` and the feature the change touches. For App Router, Server Components, or route handlers, read the matching guide in `node_modules/next/dist/docs/` before writing the plan.
2. Pick a kebab-case slug. Write `specs/<slug>/spec.md`, `plan.md`, and `tasks.md`. Fill every section from the request and the code.
3. The same slug updates those three files. A different change gets a new slug.
4. When the API must change too, name the existing endpoint the UI calls and leave `easylang_api` untouched. Browser calls go to `/api/...`.
5. Reply with the three paths and any decision the spec could not close.

## spec.md

- **Outcome** — what the user does on the phone-sized PWA, and why.
- **Route** — path constant from `src/config/routes.ts`. `/myapp/*` stays private via `getAuthInfo` in `src/app/actions.ts`.
- **Screens** — loading, empty, error, and success. Name the primary mobile layout and the desktop check.
- **Data** — request and response the UI already uses. Match `src/api/`; do not invent endpoint shapes.
- **Behavior** — `/myapp/add-word` stays fast: no new blocking work, large client bundle, or extra round-trip on that page. Review intervals stay 1, 3, 7, then 30.
- **Out of scope**
- **Acceptance** — observable UI results, including empty and error states, on a phone viewport and on desktop.

## plan.md

- Page in `src/app/` stays a thin wrapper. UI, slice, and CSS live in `src/features/<Feature>/`.
- `'use client'` only on the component that needs hooks or state. Server actions stay in `src/app/actions.ts`.
- Mutations: RTK `createAsyncThunk` + axios, then `addSuccessMessage` / `addErrorMessage` from `messagesBarSlice`. Dictionary list reads: RTK Query in `src/api/queries/wordQueries.ts`.
- Forms: `react-final-form` and existing fields in `src/components/Form*`.
- Controls: PrimeReact. Layout: Tailwind, classes merged with `twMerge`.
- New paths go in `src/config/routes.ts`. A new `/myapp/*` route stays behind the proxy in `src/proxy.ts`.
- Files to create or edit. Imports use `@/*`.

## tasks.md

Ordered checklist. Each item has an id, the files it touches, and a done check. One item is one reviewable slice: route, feature UI, state, or verification.

```markdown
- T3 — Submit state in `src/features/AddWordPage/`. Done when save still uses one request and shows success or error through the messages bar.
```

Run `yarn typecheck` when types change. Run `yarn run check` before the last task. The last task is a browser pass of the flow on desktop and a phone viewport: click, type, submit, and the empty and error states. A screenshot is not the done check.
