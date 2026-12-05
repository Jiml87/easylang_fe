# Dependency management

## Principles

- Prefer the smallest safe change that achieves the goal.
- Patch and minor updates first; batch majors separately and only with approval.
- One coherent plan before any manifest or lockfile edit.
- Prefer official release notes, changelogs, and peer-dependency ranges over assumptions.

## Versioning

- **Patch:** bug fixes; usually safe after quick validation.
- **Minor:** new features / non-breaking changes; validate more carefully around Next.js, React, and UI libraries.
- **Major:** assume breaking changes until proven otherwise; require explicit user approval.

## Lockfiles

- Commit lockfile changes together with `package.json` changes.
- Never hand-edit the lockfile.
- Keep a single package manager and its lockfile format for the repo.

## Safe practices

- Record the pre-change versions before updating.
- Avoid `--force`, `--legacy-peer-deps`, and similar bypasses unless the user explicitly approves and the report explains why.
- Do not delete dependencies to "make the solver happy" without justification.
- Prefer updating a related group together when peer ranges require it (for example React or Next.js ecosystems).
