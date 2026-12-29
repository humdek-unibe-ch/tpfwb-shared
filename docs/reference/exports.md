# Public Exports and Contracts

Audience: Developers consuming the shared package.
Status: active.
Applies to: `@tpfwb/shared` 0.1.12.
Last verified: 2026-12-28 (`IUserData.display`, `USER.UPDATE_DISPLAY_SETTINGS`); 2026-12-23 (`parseWebVtt`, `activeCueText`, `IWebVttCue`, `captions_src` and `transcript`); 2026-12-23 (`plugin-sdk` exports `isPublicId` and `PUBLIC_ID_PATTERN`; `IPageSectionWithFields.track_clicks`; removed fields-map label helpers, `profile_password_reset_success` and `assertPluginVersionSemantics`); 2026-12-22 (optional history `before_label`, `after_label`, `value_label`; `IFormListRow.labels` and `IFormListSelected.labels` from 0.1.7); 2026-12-19 (`IPageContent.can_edit`, `IUserData` dates, `IProfileStyle.label_logout`); 2026-12-18 (preview rows, activity pagination, history kind `activity_settings`); 2026-12-18 (own id is the public id, D329); 2026-12-17 (public ids, structured data config, push, activity, one stream, history kinds, `isPublicId`, `REALTIME_EVENTS`, `IHostRealtime`); 2026-12-15 (generated permissions, true auth types, sync tag `attention`, list/loop contract, old record styles removed); 2026-12-14 (brand icon files and exports, D297); 2026-12-12 (rebrand to TPF Workbench / `@tpfwb/shared` 0.1.0, plugin API 0.1.0, `BRAND`); 2026-12-10 (text store: system text catalogue and `resolveSystemText`, text and bundle API types, `meta.message_key`, sync tag `texts`, all Translations kinds, `IMobileHostServices.text`); 2026-12-09 (text store slice: option catalogue items carry `label`, the key encoder in `src/texts/`, `IPageField.translatable`, the language-independent sentinel removed, the Translations kind `section`); 2026-12-04 (SH1 leftover cleanup; manifest `security.requestHeaders`); 2026-12-03 (mobile version check nested `texts`, translation workbench contracts); 2026-12-01 (plugin SDK section); the rest 2026-11-25.
Source of truth: `package.json` `exports`, `src/index.ts`, and the modules under `src/`.

`@tpfwb/shared` is the single source of truth shared by `tpfwb-frontend` and `tpfwb-mobile` for CMS/page/style types, API contracts, theme tokens, and small runtime helpers that mirror backend behavior.

## Entry points

The package exposes one root export plus typed subpath exports (from `package.json`):

| Import specifier | Provides |
| --- | --- |
| `@tpfwb/shared` | Aggregated root surface (re-exports every module below). |
| `@tpfwb/shared/registry` | The typed `BASE_STYLE_REGISTRY` and `FORM_SECTION_STYLE_NAMES`. |
| `@tpfwb/shared/theme` | Theme token tables. |
| `@tpfwb/shared/tailwind` | Tailwind preset export. |
| `@tpfwb/shared/plugin-sdk` | Plugin runtime-shim specifier contract. |
| `@tpfwb/shared/testing` | Shared test helpers. |

The root export (`src/index.ts`) re-exports: `types`, `registry`, `api`, `theme`, `interpolation`, `cms-classes`, `assets`, `content`, `navigation`, `sync`, `texts`, `utils`, and `brand` (`BRAND`: product name `TPF Workbench` and id `tpfwb`). There is no client condition evaluator: the server evaluates conditions.

## Brand files

These package `exports` keys resolve to SVG files on disk (not JavaScript modules). Clients copy them with `npm run brand:sync` (web: `public/brand/`; mobile: rendered PNGs under `assets/brand/`).

| Export key | File | What it is |
| --- | --- | --- |
| `./brand/icon.svg` | `brand/icon.svg` | Master brand icon for light backgrounds, favicon, and the mobile app icon source |
| `./brand/icon-negative.svg` | `brand/icon-negative.svg` | Master brand icon for dark backgrounds (white outline) |

Resolve with `require.resolve('@tpfwb/shared/brand/icon.svg')` (and the same for `icon-negative.svg`).

## Source folder guide

| Path | Purpose |
| --- | --- |
| `src/types/styles/` | Per-style interfaces (layout, typography, interactive, form, auth, media). |
| `src/types/pages.ts` | CMS page structures such as `IPageContent`, `IPageItem`, and section field models. `IPageSectionWithFields.track_clicks` is the same optional boolean as `IBaseStyle.track_clicks`. |
| `src/types/auth.ts` | User/auth payloads (`IUserData`, `IUserRole`, `IUserGroup`, `IUserTimezone`, `IUserLanguage`, `IJwtPayload`) and re-export of generated permission constants. `IUserData.id` and `IJwtPayload.sub` are the signed-in person's public id (UUID v4 string), never the internal number. `IUserData.created_at` is when the account was created (UTC ISO 8601 with `Z`); `IUserData.last_login` is the last completed sign-in in the same form, or `null` when there was none. `IUserData.display` (`IDisplaySettings`) is how the person wants the screens to look: `color_scheme` (`null` when never chosen) and `admin` (`IAdminLook`: `layout`, `accent`, `menu_collapsed`, `shade_branch`); `ENDPOINTS.USER.UPDATE_DISPLAY_SETTINGS` changes it with an `IDisplaySettingsPatch`. |
| `src/types/permissions.generated.ts` | Generated `PERMISSIONS` / `TPermission` from the backend permission catalogue. Refresh with `npm run generate:permissions`; `check:schemas` fails when stale. |
| `src/types/api/` | Request/response DTOs and envelope types for auth (`ILoginUser` (`id` is the person's public id, UUID v4), `ILoginSuccessData`, `ILogin2faRequired`, device and logout bodies), pages, forms, lists (`form-lists.ts`), language endpoints; structured `data_config` (`data-config.ts`); Firebase push (`push.ts`); activity (`activity.ts`); admin CMS preferences, groups and users (`admin.ts`); page version comparison (`page-versions.ts`); public plugin manifest (`public-plugins.ts`); the text store answers (`texts.ts`) and the 3.0 bundles (`bundles.ts`) (see "Text store"). |
| `src/content/` | Content helpers both clients share: inline formatting, the option catalogue helpers (`optionLabels.ts`), form-record prefill, list URL state (`formListState.ts`), and the loop table helpers (`loopTable.ts`: `parseLoopTable`, `serializeLoopTable`, `loopTextKey`). |
| `src/texts/` | The text key encoder of the text store (`encodeTextKeySegment`, `decodeTextKeySegment`, `textItemKey`, `parseTextItemKey`, `textKeyFits`, `MAX_TEXT_KEY_BYTES`): the same keys as the backend `TextKey`, proven against one shared fixture file. The system text catalogue copy (`SYSTEM_TEXT_DEFAULTS`, `TSystemTextKey`, `TWebSystemTextKey`, `TMobileSystemTextKey`, generated) and `resolveSystemText`. |
| `src/types/mantine/` | Shared semantic size, radius, spacing, and color type definitions. |
| `src/registry/` | Typed style registry (`styles.registry.ts`) mapping `style_name` to schema metadata. |
| `src/api/` | Frontend-facing `/cms-api/v1/*` endpoint catalog (including `ENDPOINTS.LISTS.EXPORT`); mobile version check (`clientVersion.ts`); and the readers of the structured form and list refusals (`formListErrors.ts`). |
| `src/theme/` | Theme token tables and the Tailwind preset used by both apps. |
| `src/interpolation/` | `replaceCalcedValues()` placeholder replacement for CMS text. |
| `src/cms-classes/` | Tailwind class allow-list, remap table, and classifier. |
| `src/assets/` | `resolveAssetUrl()` for absolute and relative asset paths. |
| `src/sync/` | Live-sync contract: change message, tags, page `sync` block, `REALTIME_EVENTS` and event payloads (`events.ts`), `pageFromPayload` / `IPagePayload`, page lock status, helpers (see "Live sync"). |
| `src/utils/` | Shared helpers such as spacing parsing, page-data transformation, `isPublicId` / `PUBLIC_ID_PATTERN`, and the WebVTT reader. |
| `src/plugin-sdk/` | Plugin runtime-shim specifier contract. |
| `src/testing/` | Shared test helpers. |

## Usage examples

Root imports:

```ts
import {
  ENDPOINTS,
  PERMISSIONS,
  replaceCalcedValues,
  resolveAssetUrl,
  transformPageData,
} from '@tpfwb/shared';

import type { IPageContent, IUserDataResponse } from '@tpfwb/shared';
```

Subpath imports:

```ts
import { FORM_SECTION_STYLE_NAMES, BASE_STYLE_REGISTRY } from '@tpfwb/shared/registry';
import { THEME_TOKENS } from '@tpfwb/shared/theme';
import tailwindPreset from '@tpfwb/shared/tailwind';
```

`FORM_SECTION_STYLE_NAMES` is the closed list of styles that act as a form
(`form-record`, `form-log`, `entry-form-list`). The CMS add-section dialog hides
them when the parent is an `entry-form-list` (the list is already the form). The
same constant is available from the package root. The old record styles
(`entry-list`, `entry-record`, `entry-record-delete`, `entry-record-form`,
`entry-table`, `data-container`) are removed from this package.

## Entry lists and data views

An `entry-form-list` **is** the form: it carries the form fields (`name`,
submit labels, alerts, button knobs) and its input children are the form body.
`list.form_section_id` is the list's own section id when it owns its table, and
`null` when `data_table` names another table (read-only override: delete and
quick actions only) or for a `data-view`. Nested form styles below a list are
refused by the backend.

The `entry-form-list` and `data-view` styles render a list the **server** prepared
for the current visitor and URL: the page payload carries `list_state` (or
`list_error`) on the section, and `ENDPOINTS.LISTS.STATE(sectionId)` serves the same
state for the interactions after the first paint. Clients draw it and never
evaluate access, conditions or filters themselves. Writes keep using
`ENDPOINTS.FORMS` (create, update, delete) with the record `version` as
`expected_version`; a stale write answers 409 with `IFormStaleVersionData` and
writes nothing.

A `data-view` with the layout `custom` draws every record with the sections its
author placed inside it: the server renders that template once per record into
`IFormListRow.sections` (`TStyle[]`) and `IFormListInfo.row_css` holds the classes
of the element around the records (web only). Render the sections like any other
sections; when `IFormListInfo.has_template` is false, draw cards.

```ts
import {
  applyFormListUrlChange,
  emptyFormListUrlState,
  formListQueryString,
  parseFormListQuery,
  pickFormListQuery,
} from '@tpfwb/shared';

// The visitor's URL state of the list "tasks", refused early when it is malformed.
const parsed = parseFormListQuery(window.location.search, 'tasks', {
  sortable: ['title', 'entry_date'],
  controls: ['state'],
});

// A link to page 2 that keeps the language, other lists and any other parameter.
const next = formListQueryString(
  window.location.search,
  'tasks',
  applyFormListUrlChange(parsed.ok ? parsed.state : emptyFormListUrlState(), { type: 'page', page: 2 }),
);

// Forward the raw list parameters to the page endpoint so the server renders the lists.
const forwarded = pickFormListQuery(window.location.search);
```

The URL helpers mirror the backend parser rule for rule (strict: unknown, repeated,
array-style and malformed list parameters are refused, not ignored). `<list_key>.record`
is a public id (`isPublicId`). Cache keys of
list state must include the API base, the account (or guest), the language, the
platform and the declared route of the page (`formListCacheKey`), because the same
URL shows different records to different people and a record template can read
`{{route.record_id}}`. A client repeats the route of the page it shows in the state
request with `formListRouteQuery(page.route_params)` (`route[record_id]=<public id>`); the server
checks it against the routes of that page and does not believe it otherwise.

A list row and the open record carry `IFormListRow.labels` and `IFormListSelected.labels` beside `values` (0.1.7, D339): the labels of option fields in the visitor's language. Draw those labels; filters, sort, quick actions and edit keep the codes in `values`.

A public history version, a comparison and a restore preview keep the stored option code in `before`, `after` and `value` and may add `before_label`, `after_label` and `value_label` (0.1.8, D341). The labels are present only for a non-empty option value that is not truncated. Draw the label when it is there. The admin data history does not get these fields.

## Public ids

A public id is a lowercase UUID v4. `isPublicId(value)` and `PUBLIC_ID_PATTERN` live in `src/utils/publicId.ts` and are exported from the package root and from `@tpfwb/shared/plugin-sdk`. Clients use them before putting an id into a path or body. The server is the authority.

## Captions and transcripts

`IVideoStyle.captions_src` is the address of one WebVTT file in the language spoken in the video. `IVideoStyle.transcript` and `IAudioStyle.transcript` are translated rich text (HTML): sanitize them before drawing.

`src/utils/webVtt.ts` is exported from the package root for a player that draws no captions itself:

- `parseWebVtt(source: string): IWebVttCue[]` returns the cues ordered by start, `[]` for anything that does not start with `WEBVTT`. `IWebVttCue` is `{ start, end, text }`, times in seconds. Tags are removed, `&amp;`, `&lt;`, `&gt;` and `&nbsp;` decoded, cue settings ignored, and `NOTE`, `STYLE`, `REGION` and unreadable blocks skipped.
- `activeCueText(cues: readonly IWebVttCue[], seconds: number): string` returns the text on screen at that second (`start <= seconds < end`), overlapping cues one per line, `''` for none.

## Structured data config, push, activity

`IDataConfigEntry`, `IDataFilterGroup`, `IDataFilterCondition`, `TDataConfigRetrieve`, `TDataConfigTimeRange`, `IDataConfigSort` and `IQueryPreviewRequest` (`retrieve` optional) describe the structured reader of D322. `IQueryPreviewData` matches `responses/admin/data_query_preview.json`: `raw_filter` and `prepared_filter` are strings, `selected_columns` is a string, `stored_procedure` is `{ name, call, parameters }`, and `rows` is the first records the page would read (at most 25) or `null` when a value is missing. `IAdminDataRowsData` is one server page of the admin grid (`pagination`).

Push types: `IFirebaseApp`, `ICreateFirebaseAppRequest`, `IUpdateFirebaseAppRequest`, `INotificationOpenedRequest`. Endpoints: `ENDPOINTS.AUTH.DEVICES`, `DEVICES_REMOVE`, `NOTIFICATIONS.OPENED`, `ADMIN_PUSH`.

A page answer carries `IPageContent.can_edit`: whether this caller may edit the page in the admin, decided by the server per request.

Activity types: `IUserActivity`, `IActivityEventInput`, `IActivityEventsRequest`, `IActivityEventsResponse`, `IActivitySettings`, `IActivitySetupPage`, `IAdminActivityEvent`, `IAdminActivityEventsData` (`pagination` is `page`, `pageSize`, `totalCount`, `totalPages`, `hasNext`, `hasPrevious`), `IActivityPreferenceRequest`. Endpoints: `ENDPOINTS.ACTIVITY.EVENTS`, `AUTH.ACTIVITY_PREFERENCE`, `ADMIN_ACTIVITY`, `ADMIN_HISTORY.ACTIVITY_SETTINGS` (`GET /cms-api/v1/admin/activity/settings/history`). A page response may carry `activity?: { track, page_ref }`. A section may carry `track_clicks`. The profile style carries `activity_share_label`, `activity_share_description` and `label_logout` (the log out button on the profile in the mobile app). `TRevisionHistoryKind` includes `activity_settings` (the settings page of participant activity; its route needs only `admin.activity.read`).

Validate and complete-validation paths take only the token: `ENDPOINTS.USER.VALIDATE_TOKEN(token)` and `COMPLETE_VALIDATION(token)`.

## Live sync

`src/sync/` is the typed contract of live sync (task `2026-11-20-live-sync-and-edit-lock`). The
backend publishes a Mercure event `changed` with `{ "v": 1, "tags": [...] }`; a message carries names
and ids, never content. Each page payload carries `sync: { depends_on, valid_until }`, so a client
refetches only the pages whose `depends_on` names a tag of the message.

```ts
import {
  parseSyncMessageJson,
  pageDependsOn,
  pageFromPayload,
  syncRefetchDelayMs,
} from '@tpfwb/shared';

const page = pageFromPayload(response.data); // attaches payload.sync onto the page
const message = parseSyncMessageJson(event.data); // null for a higher version or no known tag
if (message && pageDependsOn(page?.sync, message.tags)) {
  setTimeout(refetchPage, syncRefetchDelayMs('changed')); // random 0 to 300 ms
}
```

- `acl` and `navigation` never match `depends_on`: they refresh every page and the navigation.
- Tags: `acl`, `navigation`, `global_values`, `texts`, `attention`, `activity`, `page:<id>`, `page_draft:<id>`, `page_lock:<id>`,
  `table:<id>`, `section:<id>`, `asset:<id>`, `res:<type>:<id>`. Unknown tags are dropped by `parseSyncMessage`.
  `texts` (system texts changed, on the public topic) never matches `depends_on`: the client refetches
  `GET /texts/{audience}`. `activity` means tracking settings changed: the client reads user data and the open page again.
- `REALTIME_EVENTS` names the six stream events: `changed`, `system-update`, `impersonation-status`, `plugin-state`, `plugin-operation-progress`, `plugin`. Payloads: `IChangedEvent`, `ISystemUpdateEvent`, `IImpersonationStatusEvent` (`active`, optional `targetEmail`, `expiresAt` as unix seconds, `expiresIn`; no person id), `IPluginStateEvent`, `IPluginOperationProgressEvent`, `IPluginEvent`.
- Headers: `HEADER_ACL_STAMP` (`X-Acl-Stamp`, response, compare with `IUserData.acl_stamp`),
  `HEADER_PAGE_VIEW` (`X-Page-View: 1`, request, one per visit), `HEADER_PAGE_VERSION`
  (`X-Page-Version`, request and response of page draft writes).
- Page edit lock: `ENDPOINTS.ADMIN_PAGE_LOCK.LOCK(pageId)` (GET status, POST acquire, DELETE release)
  and `.TAKE_OVER(pageId)` (POST); every route answers `IPageLockStatus`. Refusals use
  `PAGE_VERSION_REQUIRED_ERROR`, `STALE_PAGE_VERSION_ERROR`, `PAGE_LOCKED_ERROR` and
  `LOCK_IDLE_ENDED_ERROR` (`lock_idle_ended`; resume through take-over).
- Translations workbench (1.34.0): `ENDPOINTS.ADMIN_TRANSLATIONS` (`ENTRIES`, `SUMMARY`, `UNPUBLISHED`,
  `EXPORT`, `IMPORT_PREVIEW`, `IMPORT_APPLY`) and `ENDPOINTS.ADMIN_NAVIGATION.ITEM_HISTORY(itemId)`; the types in
  `src/types/api/translations.ts` (`ITranslationEntry` with `format` = storage kind `html` | `markdown` | `text`,
  `field_type`, `field_name`, `variables`; refusal reasons incl. `tags_mismatch`, `variables_mismatch`; the kind
  `section` with `page_id`, `context_page_ids` on an entry and `context_page_id` on a saved entry);
  `TTranslationKind` is the backend list (`action`, `asset`, `global`, `navigation_item`, `navigation_settings`,
  `page`, `record`, `resource`, `section`, `system`; the unit id is opaque);
  `TDataRevisionSource` door `translation`, `TRevisionHistoryKind` (with `navigation_menu`, `navigation_settings`,
  `global_values`).
- Mobile version check (1.35.0, F424): `HEADER_CLIENT_VERSION` (`X-Client-Version`, request),
  `HEADER_CLIENT_UPDATE` (`X-Client-Update`, response), `CLIENT_UPDATE_AVAILABLE` (`available`),
  `CLIENT_UPDATE_REQUIRED_ERROR` (`client_update_required`), `ENDPOINTS.CLIENT_VERSION`
  (`GET /cms-api/v1/client-version`), types `IClientVersionInfo`
  (`minimum_version`, `recommended_version`, `texts`) and `IClientUpdateTexts`
  (nine labels from `tpfwb-mobile-config`), and `getClientUpdateRequired(error)`
  (returns the 426 body `data` when both versions and all nine texts are
  strings, else `null`).
- `IPagePayload` / `pageFromPayload`: unwrap `{ page, sync? }` so the sync block travels with the
  cached page. `IGetPageResponse` and `IResolvePageResponse` data include optional `sync` and `activity`.
- `IAuthEventsBootstrap` is the data of `GET /auth/events`; `syncTopics` lists the topics to
  subscribe to (at least one), and `impersonationTopic` / `systemUpdateTopic` are `null` for a
  guest. `topics` is every granted topic with the event names it carries (`IAuthEventsTopic`). There is no coarse ACL `topic` field.

## Text store

Every translated text lives in the backend text store (task `2026-12-04-text-store`); the clients read texts the
server filled in and never pick a language themselves.

- System texts (the built-in labels of the clients): `ENDPOINTS.TEXTS('web' | 'mobile')` answers
  `ISystemTextsResponse` (`language_id`, `texts`: key => text). `resolveSystemText(texts, key, params?)` takes the
  server text, else the English default of `SYSTEM_TEXT_DEFAULTS`, else the key, and fills `{{name}}` placeholders.
  The catalogue copy is generated (`npm run generate:texts`, checked by `check:schemas`).
- Admin answers: `ISystemTextsAdminResponse` (each entry with its value, `source` and override per language),
  `ISystemTextsSaveRequest`, `IGlobalTextsResponse` / `IGlobalTextsSaveRequest` (`GET`/`PUT /admin/texts/global`), and
  the text rows `INavigationItemTranslation`, `INavigationSettingsTranslation` (logo alt), `IAssetTranslation` (alt).
- Errors: `error` is a stable code clients branch on and never show, `message` the text to show,
  `meta.message_key` the catalogue key of a keyed message (null otherwise).
- Bundles 3.0 (`bundles.ts`): one envelope `IBundleEnvelope` (`format`, `version: '3.0'`, `exported_at`,
  `core_version`), texts as `TBundleTexts` (text key => locale => text), refusals `IBundleImportRefusal`
  (`bundle_reference`, `bundle_invalid`) and `IBundleFormatRefusal` (`bundle_format`, `bundle_version`); section, asset
  and action bundles and the asset and action import answers.
- Style types name the fields the backend links. Slider marks are a JSON list of `IStyleMark` (`label` filled by the
  server).

## Plugin runtime-shim contract

Plugin builds and the host frontend share one list of bare specifiers that resolve through the host's runtime-shim BFF route. Read the contract from `@tpfwb/shared/plugin-sdk` instead of duplicating the list in plugin `vite.config.ts` files or the host `runtime-globals.ts`:

```ts
import {
  PLUGIN_RUNTIME_SHIM_SPECIFIERS,
  PLUGIN_RUNTIME_IMPORT_MAP,
  buildPluginRuntimeShimPath,
} from '@tpfwb/shared/plugin-sdk';
```

This contract guarantees `react`, `@mantine/core`, `@tanstack/react-query`, and `@tpfwb/shared` (plus their documented subpaths) stay single-instance across the host shell and every loaded plugin.

## Plugin SDK: what a style receives and the host limits

`@tpfwb/shared/plugin-sdk` exports `PUBLIC_ID_PATTERN` and `isPublicId`. It also carries the contract between the hosts and plugin style components. `PLUGIN_API_VERSION` (the web and backend plugin API, `0.1.0`; includes manifest `texts[]` (`IPluginManifestText`), `settings[].translatable` and `audience`, `IPluginApi.text(key, params?)`, routes with `permissions` only, and `security.requestHeaders`) and `MOBILE_RENDERER_VERSION` (the mobile renderer contract, `0.6.0`: section `track_clicks`, plus the typed `page` and `host.ui` of `0.5.0`) are separate axes.

- `IPluginStylePage` is the typed `page` both hosts pass to a plugin style: `id`, `languageId`, `locale` (the language code, `de-CH`, null while unknown), `colorScheme` (`TPluginColorScheme`: `'light'` or `'dark'`), `preview` and `routeParams`.
- `IPluginStyleProps` are the web style props (they include `page` and `pageModal`). `IMobilePluginStyleProps` are the mobile style props: `section`, `values` (the core styles' map, not part of the plugin API) and `page`.
- `PLUGIN_UPLOAD_MAX_BYTES` (25 MB) and `PLUGIN_STORAGE_MAX_BYTES` (256 KB) are the limits the app enforces for `host.upload` and the device storage, so a plugin refuses a large file before reading it.
- `IMobileHostServices.ui` (optional, C35) is the app's `IMobileUiAdapters` (`MobileButton`, `MobileText`, `MobileCard`, ...), so a mobile plugin draws native chrome in the app's HeroUI look and light/dark mode. The adapter types are exported from `plugin-sdk`; a plugin feature-detects `host.ui` and keeps a plain fallback.
- `IMobileHostServices.text(key, params?)` (optional, plugin API 0.1.0) is the mobile counterpart of `IPluginApi.text`: the app answers from the system texts it loaded (`GET /texts/mobile`, which carries the `texts[]` of enabled plugins with `audience: mobile`). The host services are shared by all plugins, so the plugin passes its full key `<pluginId>.<key>`; an unknown or not yet loaded key returns the key. A plugin feature-detects it (`host.text?.(key) ?? fallback`).
- `IHostRealtime.subscribe(topic, event, listener)` is the host stream; the host subscribes to the granted `topics[].topic` that equals `topic` or ends with `'/' + topic`. `pluginTopicPath(pluginId, key, params)` names a plugin topic as the backend's `resolveTopicIri` does, without the instance prefix (`plugin/<id>/<encoded key>/<name>/<value>`). `usePluginRealtime` keeps its call shape, opens no `EventSource`, subscribes with that path and listens for event `plugin`. `pagePrompt()` on web and mobile host services returns the page address's `prompt` when `isPublicId`, else `null`. `pagePromptFromSearch` is the helper hosts use. Publisher audience includes `'user'`.
