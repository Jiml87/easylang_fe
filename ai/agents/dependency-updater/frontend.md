# Frontend stack notes (easylang_fe)

## Stack

- Next.js (App Router) PWA
- React + TypeScript
- Yarn (lockfile: `yarn.lock`)
- Node >= 22
- PrimeReact + Tailwind (+ existing NextUI usage)
- Redux Toolkit / RTK Query
- Biome for format/lint
- Husky + lint-staged

## Package manager

- Use Yarn only. Never add `package-lock.json` or `pnpm-lock.yaml`.
- Prefer `yarn outdated`, `yarn upgrade`, and `yarn add <pkg>@<version>` over npm/pnpm commands.
- After changes, ensure `yarn.lock` remains the single lockfile.

## Dependency categories

- **Runtime:** Next.js, React, React DOM, PrimeReact/primeicons, Redux Toolkit, axios, form libraries, Tailwind-related runtime helpers.
- **Development:** TypeScript toolchain, Biome, Tailwind, PostCSS plugins, Husky, lint-staged, React type packages.
- Treat React and `@types/react` / `@types/react-dom` as a coordinated set.
- Treat Next.js upgrades as high-impact: read release notes, watch for App Router / config / PWA-related breaks, and prefer explicit approval for majors.
- Do not add another UI kit. Prefer upgrading existing PrimeReact / Tailwind / NextUI-related packages in place.
- Keep browser and PWA-related packages compatible with the mobile-first PWA target.
- Respect `engines.node` (>= 22) when evaluating tooling upgrades.

## Validation after updates

Run, in order when applicable:

1. `yarn format:check` (or `yarn format` only if an approved update requires rewriting formatted files and the user asked to apply fixes)
2. `yarn typecheck`
3. `yarn build`

There is no Jest suite in this repo; treat typecheck + build as the primary gates.

## Constraints specific to this repo

- Do not change application business logic while updating dependencies.
- Keep Add Word (`/myapp/add-word`) fast: reject dependency choices that force large client bundles onto that path unless explicitly approved.
- Preserve path alias `@/*` → `src/*`.
- Preserve Conventional Commits expectations for user-facing dependency bumps when the user later commits (`feat:` / `fix:` as appropriate).
- The Next.js agent rules block at the top of `AGENTS.md` is maintained by Next.js tooling; do not remove it while updating dependencies.
