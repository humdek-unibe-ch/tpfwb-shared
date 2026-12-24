# Testing and Coverage Gate

Audience: Maintainers of the shared package.
Status: active.
Applies to: `@tpfwb/shared`.
Last verified: 2026-12-24 (an audit that did not run fails); 2026-12-23 (`typecheck` covers test files; package-audit action and exceptions file; style child-flag parity reads the full install seed); 2026-12-15 (permission check in `check:schemas`, loop table in the coverage scope, condition evaluator removed); 2026-12-12 (rebrand); 2026-12-10 (the system text catalogue copy in `check:schemas`, `generate:texts`); 2026-12-07.
Source of truth: `package.json` scripts, `vitest.config.ts`, `scripts/check-schema-parity.mjs`, and `scripts/generate-system-texts.mjs`.

## Commands

| Command | Purpose |
| --- | --- |
| `npm test` | Run the Vitest suite (`vitest run --passWithNoTests`). |
| `npm run test:changed` | Run only tests affected by changed files. |
| `npm run test:coverage` | Run the suite with the blocking coverage gate. |
| `npm run check:schemas` | Run `scripts/check-schema-parity.mjs` (TS-mirror, style child-flag and sync tag parity), then `scripts/generate-system-texts.mjs --check` (the system text catalogue copy) and `scripts/generate-permissions.mjs --check` (the permission names). |
| `npm run generate:texts` | Rewrite `src/texts/systemTexts.generated.ts` from the backend catalogue. |
| `npm run generate:permissions` | Rewrite `src/types/permissions.generated.ts` from the backend permission catalogue. |
| `npm run typecheck` | `tsc --noEmit` and then `tsc -p tsconfig.eslint.json --noEmit`, so `src/**/*.test.ts` and `scripts/**/*.ts` are type-checked. |
| `npm run test:release` | Full gate: `headers:check`, `typecheck`, `check:schemas`, `test:coverage`, `build`. |

## Coverage gate (blocking)

`npm run test:coverage` enforces a blocking coverage gate (canonical Testing Rule 20). Per `vitest.config.ts`:

- Provider: `istanbul` (the `v8` provider double-counts files on Windows by drive-letter casing, which halves the reported number).
- Thresholds: `>= 60%` lines, functions, statements, and branches.
- Scope (`include`): the deterministic, framework-free runtime helpers both clients consume:
  - `src/interpolation/**/*.ts`
  - `src/assets/**/*.ts`
  - `src/cms-classes/classify.ts`
  - `src/utils/transformPageData.ts`
  - `src/api/rateLimit.ts`
  - `src/api/formListErrors.ts` (recognizes the 409 `stale_version`, the 422 `restore_blocked`, the 422 `invalid_form_data` and any list or write refusal by `data.reason`)
  - `src/content/optionLabels.ts` (the option catalogue `[{ value, label? }]` helpers)
  - `src/content/loopTable.ts` (the loop table parser and writer)
  - `src/texts/**/*.ts` (the text key encoder and `resolveSystemText`; `src/texts/__tests__/textKey.test.ts` runs the cases of the backend file `tests/fixtures/text-store/key-encoding.json` from the sibling backend checkout, the file `TextKeyTest` reads, so the two encoders cannot drift; without that checkout the cases of the file are skipped and the inline cases still run)
  - `src/sync/**/*.ts` (the change message parser and the tag pattern)
  - `src/content/formListState.ts` (the URL grammar of entry lists and data views; its tests reuse the vectors of the backend `FormListUrlStateParserTest`, so a drift between the server parser and the client helper fails here)
- Excluded: `**/__tests__/**` and `**/index.ts`. Type-only and data/registry modules are intentionally out of scope because line coverage on declarations is noise.

Every helper in the `include` list is imported by a test in this repo. When you add a new runtime helper to that scope, add its test in the same change so the bundle stays at or above the threshold.

## Schema parity

`scripts/check-schema-parity.mjs` keeps the TypeScript mirror aligned with the backend JSON schemas. It runs as part of `test:release` and is the parity check referenced by the backend plugin lock-file documentation.

It also checks style child-flag parity (F539) against the sibling backend checkout:

- `db/seed/styles.sql` is the full catalogue of a fresh install. A `BASE_STYLE_REGISTRY` style missing from that seed is drift.
- For every `BASE_STYLE_REGISTRY` style with `canHaveChildren: false`, the seed must set `can_have_children = 0` and list no rows for that style in `db/seed/rel_styles_allowed_relationships.sql`.
- A violation prints a `DRIFT:` line that names the style and exits non-zero.
- A seed row the check cannot read (a line that starts with `(` but does not match the INSERT row shape, including the last row that ends in `);`) prints an `ERROR:` line and fails the check; it never passes on input it skipped.
- Seed styles absent from the registry are drift. Plugin styles live outside `BASE_STYLE_REGISTRY` and are not checked.

## System text catalogue copy

`src/texts/systemTexts.generated.ts` is generated from the backend file `docs/reference/system-texts.json` (the `web` and `mobile` texts and their English defaults). `scripts/generate-system-texts.mjs` reads it from `../tpfwb-backend` or from `TPFWB_BACKEND_DIR`:

- `npm run generate:texts` rewrites the copy; without the backend file it exits 2.
- `--check` (part of `check:schemas`) exits 1 with `system texts are stale: run npm run generate:texts` when the copy differs, 0 with `OK: system texts are up to date.`, and 0 with a `SKIP:` line when the backend file is missing (the publish job has no backend checkout).
- `scripts/__tests__/generate-system-texts.test.ts` proves the three cases on a copy of the catalogue, one default changed for the stale case.

`npm run typecheck` runs `tsc --noEmit` (`tsconfig.json`, tests excluded) and then `tsc -p tsconfig.eslint.json --noEmit`. The second program includes `src/**/*.ts`, so the typed examples in `src/types/api/__tests__/textStoreShapes.test.ts` must match their types.

## Package audit

`.github/actions/package-audit` is the composite action that fails on a high or critical hole in a shipped package (D373). Inputs: `manager` (`npm` or `composer`, required), `directory` (default `.`), `exceptions` (default `.github/audit-exceptions.json`, relative to the repository root). The script is `.github/actions/package-audit/package-audit.mjs`.

An exceptions file is a JSON array of `{ "id": "GHSA-…", "package": "name", "reason": "text", "until": "YYYY-MM-DD" }`. A missing file is an empty list. An audit that did not run (registry not reachable, no lockfile) exits 2, so the gate never passes without a check. An entry without a reason or a date exits 2. An exception covers an advisory when `id` and `package` match and `until` is today or later (UTC). An unused exception prints `remove or renew: <id>` and does not fail. An expired exception fails.

Local run: `node .github/actions/package-audit/package-audit.mjs --manager npm --directory .`.
