# Frontend checks (easylang_fe)

- **API contracts** — requests and responses match `src/api/` and the existing API types. When the caller passes a backend contract, check the change against it as well.
- **UI states** — views that load data handle loading, empty list, and error states. Mutations report success or failure.
- **Mobile layout** — the change works on a phone-sized screen without overflow, clipped controls, or unreachable actions.
- **Add Word speed** — `/myapp/add-word` gets no new blocking work, large client bundles, or extra round-trips.
