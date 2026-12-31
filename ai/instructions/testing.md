# Testing and validation

## Full check

`yarn run check` is the full check for this repo: Biome lint and format, Next.js type generation, and typecheck. UI changes also need a browser pass on desktop and a phone viewport.

## When validating dependency changes

Run the repo's standard checks after any applied update:

```bash
yarn run check
yarn build
```

Use analysis-mode findings alone when the user only asked for a plan.

## How to report failures

For each failure:

1. Command that failed
2. Whether it likely existed before the update
3. Suspected dependency or breaking change
4. Narrowest next step (pin, skip that package, or request approval for a related upgrade)

## Distinguishing pre-existing issues

- If practical, note failures that reproduce on the unchanged tree.
- If the prior state cannot be checked, mark the failure as **unverified pre-existing** rather than blaming the update.
- Do not claim green validation when any required check failed.
