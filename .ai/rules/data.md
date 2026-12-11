---
paths:
  - 'presenters/**'
  - 'internal/frontendgen/**'
  - 'commands/frontend_generate.go'
  - 'resources/js/types/**'
  - 'resources/js/utils/route.ts'
  - 'resources/js/utils/routes.generated.ts'
---

# Frontend data and generation

## Presenters define the frontend contract
Keep frontend-facing Go structs in `presenters/`. They are the source of truth for page props and the generated TypeScript types.

- Use camelCase JSON names and encode only the fields the page needs.
- Always-present nullable values use a pointer without `omitempty` so the page receives `null`. Use `omitempty` only when omission is intentional, and remember it also drops `false` and `0`.
- Send IDs that may exceed JavaScript's safe integer range as decimal strings. Keep timestamps as RFC 3339 strings when a page needs them.
- Map models to summaries instead of rendering them directly when the shape is a stable contract. Shared auth props expose `user` as `*UserSummary` (`json:"user"`), which contains only string `id` and `name`. Guests receive a null `user`; credentials, tokens, and unused private fields never leave the server.
- Page structs implement `Component() string` and are rendered with `inertia.RenderPage`. Pages without local props are rendered with `inertia.Render` and need no presenter.
- Do not add pagination wrappers or speculative fields until a page consumes them.

## Generate the TypeScript outputs
`go run . frontend:generate` (or `laravel frontend:generate`) writes:

- `resources/js/types/generated.d.ts`
- `resources/js/utils/routes.generated.ts`

The command is a Laravel console command registered in `commands.All`. It reads the live registered routes through the route reader exposed by `services.New`, writes deterministically, and implements `Name`, `Description`, `Flags`, and `Run` like the framework's console commands. `internal/frontendgen` holds the `coder/guts` configuration and the pure rendering and checking logic so it can be tested without a console; do not spawn a subprocess or boot a second application.

`go run . frontend:generate --check` reports either stale file, exits nonzero, and never writes. Run it in CI and whenever a presenter or route changes. Commit both outputs and never edit them by hand.

Generation covers named application web and Inertia routes only. Exclude unnamed routes, framework-only routes, API routes, wildcard catchalls, route domains, and model-bound signatures that cannot be expressed as strings. A named frontend route that cannot be represented is an error, not a silently skipped route.

## Route helper semantics
`resources/js/utils/route.ts` is the hand-maintained runtime wrapper; it imports the generated route table. `route()` returns a relative URL, and `routeAction()` returns Inertia's `{ url, method }` shape for `<Form :action>`.

- Enforce required `{param}` and optional trailing `{param?}` parameters in the generated types, with no gaps.
- Encode each path segment separately and reject empty required values and dot segments.
- Accept query values separately from path parameters and serialize them with `URLSearchParams`, including repeated values.
- Map `GET` and `HEAD` to `get`. Exclude absolute URLs, signed URLs, mailed URLs, model arguments, and domains; those URLs stay server-generated.
- TypeScript must reject unknown route names and missing required parameters.

## Type the frontend contract
Augment `InertiaConfig.sharedPageProps` and the flash envelope in `resources/js/types/global.d.ts`, and import generated page types into each page's `defineProps`. `global.d.ts` is for framework augmentation only; hand-written domain types belong in `resources/js/types/<domain>.d.ts` or beside the page when local. Never duplicate a presenter shape by hand.
