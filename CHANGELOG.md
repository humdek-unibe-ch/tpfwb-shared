# Changelog

## 0.1.12 - 2026-12-28

- `IUserData.display` (`IDisplaySettings`): how a person wants the screens to look, kept in the account: light, dark or auto, and for the admin the menu layout, colour, collapsed menu and shade (`IAdminLook`, `TColorSchemeChoice`, `TAdminLayout`, `TAdminAccent`). Endpoint `USER.UPDATE_DISPLAY_SETTINGS`, body `IDisplaySettingsPatch` (D399, D401).
- Fixed: the action `package-audit` fails when the audit itself did not run (registry not reachable, no lockfile); it passed before
- `package-audit` fails a pull request on a high or critical hole in a shipped package; updates arrive as one pull request a week (D373)

## 0.1.11 - 2026-12-23

- Packages raised to the newest versions our lint tools accept. TypeScript is `6.0.3` (`typescript-eslint` 8.77.0 accepts only `<6.1.0`).
- `npm run typecheck` type-checks test files as well as the package (`tsc --noEmit` and `tsc -p tsconfig.eslint.json --noEmit`).
- `IPageSectionWithFields.track_clicks` matches `IBaseStyle.track_clicks`.
- `@tpfwb/shared/plugin-sdk` exports `PUBLIC_ID_PATTERN` and `isPublicId`.
- Removed: the fields-map label helpers, `profile_password_reset_success`, and `assertPluginVersionSemantics`.
- Composite action `.github/actions/package-audit` fails a pull request on a high or critical hole in a shipped package, unless an exception with a reason and an end date covers it.
- GitHub Actions in this repository are pinned to a commit.
- `IVideoStyle.captions_src` (one WebVTT file), `IVideoStyle.transcript` and `IAudioStyle.transcript` (translated rich text). `parseWebVtt`, `activeCueText` and `IWebVttCue` read a captions file for a player that draws none itself (F423).
- New system text keys: `web.a11y.skip_to_content`, `web.media.transcript`, `web.media.captions`, `mobile.media.transcript`. Removed system text keys: the `web.entry_table_style.*` and `mobile.entry_table.*` keys no client reads (F690).

## 0.1.10 - 2026-12-22

- Form submit takes optional `submission_key`; the success answer carries `repeated`. `getFormRecordExists` reads the `409 record_exists` of a one-record form (contract C1, F754).
- New system text keys: `web.form_style.record_exists`, `web.profile.password_changed_sign_in`, `mobile.form_user_input_hooks.record_exists`, `mobile.profile.password_changed_sign_in`.
- The brand SVGs are packed with LF line endings on Windows too (D297).

## 0.1.9 - 2026-12-22

- New system text keys for style fields an editor left empty (styles have no English text defaults any more): `mobile.common.could_not_load_page`, `mobile.form_user_input.save`, `mobile.form_user_input.update`, `mobile.login.alert_rate_limited`, `mobile.number_input.enter_number`, `mobile.page.section_from_plugin`, `mobile.profile.share_my_activity`, `mobile.profile.share_my_activity_description`, `mobile.reset_password.alert_rate_limited`, `mobile.two_factor.alert_fail`, `mobile.two_factor.title`, `mobile.version.app`, `mobile.version.filter`, `mobile.version.frameworks`, `mobile.version.libraries`, `mobile.version.no_match`, `mobile.version.plugins`, `mobile.version.title`, `web.button.confirmation_message`, `web.login_style.alert_rate_limited`, `web.reset_password_style.alert_rate_limited`, `web.two_factor_auth.text`, `web.validate.name_placeholder`, `web.validate.name_visible`, `web.validate.password_placeholder`, `web.validate.subtitle`, `web.validate.title`, `web.version.filter`, `web.version.frameworks`, `web.version.libraries`, `web.version.no_match`, `web.version.plugins`, `web.version.title`, `web.version.website`.
- Removed system text keys (halves of one sentence, replaced by whole sentences with a placeholder): `mobile.common.could_not_load`, `mobile.page.mobile_build_open_web`, `mobile.page.section_provided`.

## 0.1.8 - 2026-12-22

- New system text keys (contract C6 of `fix-1.md` of `2026-12-21-pre-release-cleanup`): `web.form_list.history_op_create`, `web.form_list.history_op_update`, `web.form_list.history_op_delete`, `web.form_list.history_op_restore`, `web.form_list.history_op_baseline`, `web.form_list.history_op_exclude`, `web.form_list.history_op_include`, `web.form_list.history_door_form`, `web.form_list.history_door_admin`, `web.form_list.history_door_quick_action`, `web.form_list.history_door_job`, `web.form_list.history_door_import`, `web.form_list.history_door_system`, `web.form_list.history_door_plugin`, `web.form_list.history_actor_visitor`, `web.form_list.history_actor_system`, `web.form_list.history_actor_job`, `web.form_list.history_unknown_actor`, `web.form_list.history_by`, `web.form_list.history_on_behalf_by`, `web.form_list.history_from_version`, `web.form_list.history_via`, `web.form_list.fields_changed_one`, `web.form_list.fields_changed_many`, `web.form_list.results_one`, `web.form_list.results_many`, `web.form_list.entry_fallback`, `web.form_list.restore_set`, `web.form_list.restore_remove`, `web.form_list.restore_field_missing`, `web.form_list.restore_language_missing`, `web.form_list.restore_file_unavailable`, `web.form_list.restore_invalid_value`, `web.file_input.current_files`, `web.unknown.children_one`, `web.unknown.children_many`, `web.account_menu.login`, `web.account_menu.profile`, `web.account_menu.logout`, `web.account_menu.logging_out`, `web.account_menu.open`, `web.form_submission.check_input`, `web.form_submission.submit_failed_title`, `web.form_submission.submit_failed`, `web.form_submission.update_failed_title`, `web.form_submission.update_failed`, `mobile.list.fields_changed_one`, `mobile.list.fields_changed_many`.
- Removed system text keys: `web.form_list.page`, `web.form_list.field_changed`, `web.unknown.style_has`, `web.unknown.child_component`, `web.unknown.may_also_affected`, `mobile.list.field`, `mobile.list.s`, `mobile.list.changed_2`.
- Optional history labels beside option codes (D341): `IFormListValueChange` and `IFormListRestoreChange` carry `before_label` and `after_label`; `IFormListStateField` carries `value_label`. Absent for other fields and in the admin history.

## 0.1.7 - 2026-12-21

- New system text keys for visitor labels (contract C3 of `2026-12-21-pre-release-cleanup`).
- `IFormListRow` and `IFormListSelected` carry `labels: Record<string, string>` beside `values` (D339).

## 0.1.6 - 2026-12-19

- `IPageContent.can_edit`: the server says whether the caller may edit the page (F279)
- `IUserData.created_at` and `IUserData.last_login` (F724)
- `IProfileStyle.label_logout` (F725)
- Breaking for consumers: code that builds an `IUserData` needs the two dates.

## 0.1.5 - 2026-12-18

- The data source preview carries rows (D332) and its types match the backend schema; the activity log's pagination is pageSize, totalCount, totalPages, hasNext, hasPrevious; history kind activity_settings.
- Breaking for consumers: IAdminActivityEventsData.pagination, IQueryPreviewData.

## 0.1.4 - 2026-12-18

- A signed-in person is named by public id: `IUserData.id`, `ILoginUser.id` and `IJwtPayload.sub` are strings (UUID v4). `IImpersonationStatusEvent` names nobody by id; `expiresAt` is a number (unix seconds).
- Breaking for consumers: the three ids above.

## 0.1.3 - 2026-12-17

- Public ids: `PUBLIC_ID_PATTERN` and `isPublicId`. List rows, form writes and managed users use public ids. Two-factor uses `challenge`; reset-password is `{token, password}`.
- Structured `data_config` (`IDataConfigEntry`, filter groups, sort, time range, limit). Admin grid answers carry `pagination`.
- Settings: maintenance without `forced_by_env`; runner settings without interval or per-run limit. History kinds of D319.
- Push: device register/remove, Firebase apps, notification opened. One live stream: `REALTIME_EVENTS`, `IAuthEventsBootstrap.topics`, tag `activity`.
- Activity: user and page activity, event batch, admin settings and events, profile share fields, section `track_clicks`.
- Plugin SDK: `IHostRealtime`, `pagePrompt()`, publisher audience `user`. `usePluginRealtime` rides the host stream on the backend topic path (`pluginTopicPath`). `MOBILE_RENDERER_VERSION` `0.6.0`. Plugin API stays `0.1.0`.
- Breaking for consumers: public record and managed-user ids, auth bodies without `id_users`, list history actor without user ids, `usePluginRealtime` no longer opens `EventSource`.

## 0.1.2 - 2026-12-15

- Generated `PERMISSIONS` / `TPermission` from the backend permission catalogue (`npm run generate:permissions`; checked by `check:schemas`).
- Sync tag `attention` and a parity check against backend `SyncTag::PATTERN`.
- `IUserData` and login types match the backend schemas (`IUserRole`, `IUserGroup`, `IUserTimezone`, `IUserLanguage`, `ILoginUser`).
- Page version comparison types (`page-versions.ts`) and public plugin manifest types (`public-plugins.ts`).
- Client condition evaluator and `json-logic-js` removed; `condition` / `data_config` are only for debug sections.
- List state contract: `view_mode`, export and language-preview capabilities, labels `not_found` / `export`; `ENDPOINTS.LISTS.EXPORT`; loop table helpers (`parseLoopTable`, `serializeLoopTable`, `loopTextKey`).
- Removed styles and types: `entry-list`, `entry-record`, `entry-record-delete`, `entry-record-form`, `entry-table`, `data-container`.
- Breaking for consumers: `IUserData`, `ILoginSuccessData`, the removed condition evaluator, `ADMIN_ACTION_TRANSLATION_READ` (never a core permission), and the types of the six removed styles.

## 0.1.1 - 2026-12-14

- Brand icon master files `brand/icon.svg` and `brand/icon-negative.svg`, shipped in the package and exported as `@tpfwb/shared/brand/icon.svg` and `@tpfwb/shared/brand/icon-negative.svg` (D297).
- Node 26 in CI (`node-version: '26'`) and `engines.node` `>=26`; `@types/node` `^26.6.12` (D294).

## 0.1.0 - 2026-12-12

First version as TPF Workbench (`@tpfwb/shared`). The entries of the earlier versions follow below, under "Before TPF Workbench".

Formerly: `@selfhelp/shared` 1.0.0 to 1.38.0 (deprecated on npm).

### What this package contains (summary of the work before the rebrand)

#### Types and contracts

- CMS page, section, style and field TypeScript types shared by web and mobile
- Auth and user-data payloads, JWT fields, permission constants
- API envelope types and the `/cms-api/v1` endpoint catalogue (`ENDPOINTS`)
- Form submit, update, list and record DTOs; list URL state helpers
- Language types including `isDefault` and `deleted_at`
- Structured form and list refusal readers (`formListErrors`)
- Actions, scheduled jobs, timeline, attention and test-clock API types
- Backup and registry index types used by the manager pairing

#### Style registry

- Typed `BASE_STYLE_REGISTRY` and `FORM_SECTION_STYLE_NAMES`
- Per-style interfaces for layout, typography, interactive, form, auth and media
- Platform filtering (web / mobile / both) for plugin-extended styles
- Schema-parity check that every style's child flags match the registry

#### Theme and CSS helpers

- Shared theme token tables and the Tailwind preset
- CMS class allow-list, remap table and classifier
- Asset URL resolution for absolute and relative paths
- Condition evaluator and `replaceCalcedValues` interpolation helpers

#### Text store and translations

- System text catalogue (`SYSTEM_TEXT_DEFAULTS`, key types, `resolveSystemText`)
- Text key encoder (`encodeTextKeySegment`, `textItemKey`, `parseTextItemKey`, …)
- Text and bundle 3.0 API types; sync tag `texts`
- Translations workbench kinds, entries, summary and unpublished endpoints
- Option catalogue helpers (`{ value, label? }`); no language-independent sentinel
- `IPageField.translatable` and property field values
- `IApiMeta.message_key` for keyed messages; stable `error` codes

#### Live sync and page lock

- Sync change messages, tags (`TSyncTag`), `pageDependsOn` helpers
- Page payload with `sync` block; `pageFromPayload`
- ACL stamp and page-view headers; optional `acl_stamp` on user data
- Page lock idle-ended error constant

#### Plugin SDK

- `PLUGIN_API_VERSION` `0.1.0` (restarted with the product; same contract surface as before)
- Manifest types: routes with `permissions` only, `security.requestHeaders`, `texts[]`, settings `translatable` / `audience`
- Web `definePlugin` / `IPluginApi` (`resources`, `settings`, `sectionAnchor`, `text`)
- Mobile registration, `MOBILE_RENDERER_VERSION` `0.5.0`, typed `page` and optional `host.ui`
- Mobile host services: upload, permissions, plugin storage, `users.searchManaged`, `text`
- Plugin sync map, resource tags, upload/storage byte limits
- Compatibility helpers: bare `pluginApiVersion` is a minimum within the same major
- Runtime shim import map so host and plugins share one React / Mantine / shared instance

#### Access and client version

- Client version check types and headers (`HEADER_CLIENT_VERSION`, update texts)
- On-behalf form fields and managed-user endpoints
- Language admin permissions; settings-page permission cleanup

#### Content helpers

- Inline rich-text parse/strip helpers (`parseInlineRich`, `IInlineNode`)
- Form-record prefill for language-independent cells
- Navigation payload types (menus, settings, branding)

#### Tooling and certification

- Plugin certification kit (`@tpfwb/shared/testing`): manifest, capabilities, compatibility shape, lookup ownership, db naming
- Plugin id pattern allows `_` (`tpfwb-pl-survey_js`)
- Schema-parity script against backend JSON Schemas
- Coverage gate (blocking), SPDX header check, Vitest build
- Brand constant `BRAND` (`name: 'TPF Workbench'`, `id: 'tpfwb'`)

## Before TPF Workbench

The entries of the versions before the rebrand, as they were written, one heading level down. Names in them are the new ones (the map renamed them); version numbers are the old ones.

### v1.38.0

Minor: one text store for every translated text (task `2026-12-04-text-store`). Breaking for consumers that read the
removed style fields or `option_labels`. Plugin API `0.6.0`.

- **Added** the system text catalogue: `SYSTEM_TEXT_DEFAULTS` (the English `web.*` and `mobile.*` texts), the key types
  `TSystemTextKey`, `TWebSystemTextKey`, `TMobileSystemTextKey` in `src/texts/systemTexts.generated.ts`, generated from
  the backend `docs/reference/system-texts.json` by `npm run generate:texts`; `npm run check:schemas` fails when the copy
  is stale. `resolveSystemText(texts, key, params?)` picks the server text, else the default, else the key, and fills
  `{{name}}` placeholders.
- **Added** the text API types (`src/types/api/texts.ts`): `GET /texts/{audience}` (`ISystemTextsResponse`,
  `ENDPOINTS.TEXTS(audience)`), the System texts admin answer and save (`ISystemTextAdminEntry`, `TSystemTextSource`,
  `ISystemTextsSaveRequest`), the global values (`IGlobalTextsResponse`, `IGlobalTextsSaveRequest`) and the text rows of a
  menu item, the logo alt and an asset alt (`INavigationItemTranslation`, `INavigationSettingsTranslation`,
  `IAssetTranslation`).
- **Added** bundle 3.0 types (`src/types/api/bundles.ts`): `TBundleFormat`, `IBundleEnvelope`, `TBundleTexts`,
  `IBundleProblem`, `IBundleImportRefusal`, `IBundleFormatRefusal`, the section, asset and action bundles and the asset
  and action import answers.
- **Added** `IApiMeta.message_key` (the catalogue key of a keyed `message`); `error` is a stable code that is never shown,
  `message` the text to show.
- **Added** the sync tag `texts` (system texts changed) to `TSyncTag` and `SYNC_TAG_PATTERN`.
- **Added** `ILanguage.isDefault`: the server marks the CMS default language (D261).
- **Added** `ILanguage.deleted_at` (task `2026-12-11-database-fixes`).
- **Changed** `TTranslationKind` to the backend kinds: `action`, `asset`, `global`, `navigation_item`,
  `navigation_settings`, `page`, `record`, `resource`, `section`, `system`; `TRevisionHistoryKind` adds
  `navigation_menu`, `navigation_settings`, `global_values`.
- **Changed** the style types to the fields the backend links (F415): added `IStyleMark` (slider marks, the server fills
  `label`) and the linked fields the types lacked (among them `locked_after_submit`, `input` `label`/`size`/`radius`,
  `tabs` `orientation`/`radius`, `form-log` `data_table`); removed fields no style links (`fields_map_labels`,
  `image_selector`, `markdown_editor`, `is_inline`, `items`, `has_crossfade`, `id_prefix`, carousel `sources`, `legend`,
  `line_clamp` of `entry-list`, the `web_chip_*` values, `web_color_input_swatches`, the three `web_color_picker_*`
  button fields, `web_timeline_line_variant`, `placeholder` of `rich-text-editor`, `min`/`max` of `textarea`).
  `entry-table.field_labels` holds the column headers in the visitor's language.
- **Added** plugin API `0.6.0`: manifest `texts[]` (`IPluginManifestText`), `settings[].translatable` and `audience`,
  and `IPluginApi.text(key, params?)` (the plugin's system text in the visitor's language).
- **Added** the optional `IMobileHostServices.text(key, params?)`, the mobile counterpart of `IPluginApi.text`: the app
  answers from its loaded system texts (`GET /texts/mobile`); the plugin passes its full key `<pluginId>.<key>` and
  feature-detects it (decided by the user on 2026-12-10, task `2026-12-04-text-store` part 6).
- **Added** `src/texts/`: `encodeTextKeySegment`, `decodeTextKeySegment`, `textItemKey`, `parseTextItemKey`,
  `textKeyFits` and `MAX_TEXT_KEY_BYTES`, the text key encoder of the backend `TextKey`. Its test runs the cases of the
  backend file `tests/fixtures/text-store/key-encoding.json`, the file the PHP test reads.
- **Changed** the option helpers of `src/content/optionLabels.ts` to the new catalogue: an item is `{ value, label? }`
  (the server fills `label` in the visitor's language), `resolveOptions(catalog)` draws the label or the code,
  `resolveOptionLabel(code, catalog)` and `resolveOptionValueLabels(value, catalog)` take the catalogue.
- **Removed** `option_labels` from the select, radio, combobox and segmented-control style types, and
  `parseOptionLabels`, `resolveOptionCodesLabels`, `IOptionLabelMap` and the legacy `text` label of an item.
- **Removed** `LANGUAGE_INDEPENDENT_ID`, `LANGUAGE_INDEPENDENT_LOCALE` and `isLanguageIndependent`: there is no language
  `all` any more; languages start at id 1. `formRecordPrefill` reads a row without `id_languages` as the cells that have
  no language.
- **Changed** `IPageField`: `display` is `translatable`, a property field carries its `value`.
- **Added** the Translations kind `section` (`TTranslationKind`), `page_id` and `context_page_ids` on `ITranslationEntry`
  and `context_page_id` on `ITranslationSaveEntry`: a section text is one unit however many pages show it, listed under
  the lowest page the caller may read, and a save names the page it goes through.
- **Added** style child-flag parity to `npm run check:schemas` (F539): every
  `BASE_STYLE_REGISTRY` style with `canHaveChildren: false` that appears in the
  backend seed must have `can_have_children = 0` and no allowed-children rows.
  The check reads every seed row (including the last line ending in `);`) and
  fails on an unparsable row instead of skipping it.
- **Fixed** `NAVIGATION_BUNDLE_VERSION` is `3.0`, the version the core exports; the web Navigation import refused every
  current menu bundle.
- **Added** `override_hash`, `content_hash`, `seen_hash`, `ITextChangedEntry`, `ITextChangedErrorData` and the history
  kind `system_texts` (task `2026-12-11-text-store-history`).

### v1.37.0

Minor: SelfHelp 1 / legacy cleanup (task `2026-12-04-sh1-leftovers`, Part 3).
Breaking for consumers that still imported the removed aliases or optional
legacy fields. Plugin API `0.5.0`.

- **Removed** `IFormResultLegacyFields` and its optional fields
  (`success`, `redirect_url`, `message`, `field_errors`) from
  `IFormSubmitData` / `IFormUpdateData` / `IFormDeleteData`. Form results match
  the JSON schemas only.
- **Removed** optional `content_ref` / `page_ref` from form submit and update
  results (they were never in the schemas).
- **Removed** `IAuthEventsBootstrap.topic` (ACL changes use `changed` + tag
  `acl` and `X-Acl-Stamp`).
- **Removed** update statuses `approved` and `running` from
  `TUpdateOperationStatus`.
- **Removed** deprecated aliases `resolveSharedStyleForWeb`,
  `resolveSharedStyleForMobile`, `ICmsAppAssignedPage`, and `STYLE_REGISTRY`
  (use `toMantineSemanticProps` / `toHeroUiSemanticProps`, `ICmsAppPage`, and
  `BASE_STYLE_REGISTRY`).
- **Removed** `meta` from `IContentField` and from the object form of
  `IBasePageSection.level` (task `2026-12-04-sh1-leftovers`, fix round 1, F1-P3).
  The host no longer sends a field's `meta`; a translated field value is
  `{ content }` (plus the optional `type`, `id`, `default`), and `level` is
  `number | { content: string }`.
- **Removed** CMS class remaps `mantine-fw` / `mantine-h-full`.
- **Changed** `INavigationBranding.logo_size` and `logo_variant` to required.
- **Changed** `IPluginManifestApiRoute` to `permissions` (string array) only;
  the route `permission` string shorthand is gone.
- **Changed** `PLUGIN_API_VERSION` `0.4.0` -> `0.5.0`.
- **Changed** `BackupManifest.origin` is required (`BackupOrigin`); aligned with
  the manager backup contract (no soft default to `manual`).
- **Changed** `RegistryIndex.mobilePreview` and
  `InstanceLock.core.requiredFrontendRange` are required (manager current
  formats only).
- Page list `title` remains `string | null` (F460).

### v1.36.0

Minor: plugin API `0.4.0` (decided 2026-12-04). Additive.

- **Added** manifest `security.requestHeaders` (`IPluginManifestSecurity`): the
  request headers of a plugin's own routes that the host adds to its CORS
  allow-list while the plugin is enabled, so a cross-origin client (the mobile
  app in a browser) can send a secret as a header instead of in the URL.
- **Changed** `PLUGIN_API_VERSION` `0.3.0` -> `0.4.0`. A host `0.4.0` still
  accepts plugins that declare `0.3.0` or `0.2.x`.

### v1.35.0

Minor: mobile app version check contract (F424; task
`2026-12-03-mobile-version-check`, Part 1; fix-1 nested `texts`). Additive.
Never published before this shape.

- **Added** request header `HEADER_CLIENT_VERSION` (`X-Client-Version`) and reply
  header `HEADER_CLIENT_UPDATE` (`X-Client-Update`).
- **Added** `ENDPOINTS.CLIENT_VERSION` (`GET /cms-api/v1/client-version`).
- **Added** `IClientUpdateTexts` (nine screen/hint labels), `IClientVersionInfo`
  (`minimum_version`, `recommended_version`, `texts`),
  `CLIENT_UPDATE_REQUIRED_ERROR` (`client_update_required`),
  `CLIENT_UPDATE_AVAILABLE` (`available`), and `getClientUpdateRequired()` in
  `src/api/clientVersion.ts` so clients read a 426 update-required body the
  same way. All nine `texts` keys must be strings or the helper returns null.

### v1.34.0

Minor: translation workbench contracts for the admin Translations screen
(task `2026-11-30-translation-fallback`, Part 2; extended by
`2026-12-02-translations-redesign`, Part 2). Additive. Includes everything of v1.33.0.

- **Added** API types in `src/types/api/translations.ts` for translation
  entries, summary, save, unpublished pages and import preview (C3â€“C6, C12).
- **Added** endpoint constants `ENDPOINTS.ADMIN_TRANSLATIONS` (entries, summary,
  unpublished, export, import preview/apply) and
  `ENDPOINTS.ADMIN_NAVIGATION.ITEM_HISTORY` (C7, C13).
- **Changed** `TDataRevisionSource` to include door `translation`; **added**
  `TRevisionHistoryKind` with `navigation_item` (C7, C13).
- **Added** (redesign K1) on `ITranslationEntry`: `field_type`, `field_name`,
  `variables` (`ITranslationVariablesRef` with
  `TTranslationVariablesContext` `section` | `page` | `action` | `global`).
- **Changed** (redesign K1a, fix 1) `ITranslationEntry.format` /
  `TTranslationFormat`: now names how the value is stored (`html` for
  RichTextField / TextInputWithMentions fields and action subject/body;
  `markdown` for field type `markdown`; `text` for plain identifiers, email,
  code, menu, record and global units). Same three values as C3; the screen
  draws from it. JSDoc updated.
- **Added** (redesign K3) refusal reasons `tags_mismatch` and
  `variables_mismatch` on `TTranslationRefusalReason` (import preview/apply).

### v1.33.0

Minor: plugin data doors (backend) and two SDK additions. `PLUGIN_API_VERSION`
stays `0.3.0` (v1.32.0); additive. `MOBILE_RENDERER_VERSION` is `0.5.0`: the
mobile host passes the typed `page` to plugin styles and offers `host.ui`; a
plugin that relies on them declares `compatibility.mobile` `>=0.5.0`.

- **Changed** plugin API `0.3.0` also covers the backend data doors:
  `saveWithoutOwner`, `deleteRecord`, column labels and taking over a visitor's
  record on `PluginRecordWriterInterface`, `PluginDataTableInterface` (C31) and
  `PluginRecordFilesInterface` (C32).
- **Added** `PLUGIN_UPLOAD_MAX_BYTES` (25 MB, C27) and `PLUGIN_STORAGE_MAX_BYTES`
  (256 KB, C29) to `plugin-sdk`, the limits the app enforces, so a plugin
  refuses a large file before reading it instead of copying the number (F438).
  The app can import them instead of defining its own.
- **Added** to `IPluginStylePage`: `locale` (the page's language code, `de-CH`,
  null while unknown) and `colorScheme` (`light` | `dark`, `TPluginColorScheme`),
  so a plugin shows its own texts in the page's language and follows light or
  dark mode where the host theme does not reach (a WebView).
- **Added** `IMobilePluginStyleProps` (`section`, `values`, `page`): the mobile
  host now passes the same typed `page` to plugin styles as the web host, so a
  plugin reads the page, language and light/dark mode the same way on both
  platforms instead of untyped `values` keys.
- **Added** `IMobileHostServices.ui` (optional, C35): the app's own UI
  adapters (`IMobileUiAdapters`: `MobileButton`, `MobileText`, `MobileCard`, ...)
  on HeroUI Native in the app's light and dark mode, so a mobile plugin draws
  its native chrome (error box, button, notice) like the rest of the app instead
  of with hard-coded colours. The adapter types are exported from `plugin-sdk`.
  A plugin feature-detects `host.ui` and keeps a plain fallback for an older app.

### v1.32.0

Minor: December revision rework contracts for the web and mobile clients and
the plugin SDK (task `2026-11-27-december-revision-rework`, Part 5). Additive.
`PLUGIN_API_VERSION` becomes `0.3.0`.

- **Changed** `PLUGIN_API_VERSION` `0.2.0` â†’ `0.3.0`. A bare `pluginApiVersion`
  is a minimum within the same major **including the patch** (F332 / F363),
  matching the backend: host `0.3.0` accepts `0.3.0`, `0.2.0` and `0.2.9`, and
  refuses `0.3.1`, `0.4.0` and `1.0.0`.
- **Added** host bridges `users.searchManaged` on web (`IWebHostServices` +
  `set/getWebHostServices`) and mobile (`IMobileHostServices.users`), with the
  C6 managed-users shape (`items` of `{id, label}`, `total`, `page`,
  `page_size`).
- **Added** API types for actions, scheduled jobs, timeline, attention,
  managed users, revision headers (`actor_kind`, `job_id`, `page_ref`,
  `random_seed`), record exclusion, admin restore, and page version
  `bound_items` / `bound_assets` (C2â€“C7, C9â€“C19).
- **Added** `allow_on_behalf` on form styles and `on_behalf_of_user_id` on form
  write requests (C6); `section.plugin.seed` on page sections (C14).
- **Added** endpoint constants for managed users, timeline, test-clock,
  actions, scheduled jobs, attention, exclude/include and table erase.
- **Changed** schema-parity inventory to cover the December admin and
  frontend contracts.
- **Fixed** `IActionDryRunResponse` (fix round 1 of the same task): `data` is
  `{ outcome: ITriggerOutcome }`, as `POST /admin/actions/{id}/dry-run` answers
  (`action_dry_run_envelope.json`). It was typed as the outcome itself. The
  schema-parity inventory has a row for the envelope, so `npm run check:schemas`
  fails when the two drift apart again.
- **Added** `IUserTimelineQuery`, the query string of
  `GET /admin/users/{id}/timeline`, with the new `action_id` (only the job and
  trigger events of one action; the cursor pages follow the filtered list).

### v1.31.0

Minor: plugin host hooks contracts for resource tags, sync map, manifest
settings and the web SDK surface (task `2026-11-25-plugin-resource-hooks`).
Additive, no breaking change. `PLUGIN_API_VERSION` becomes `0.2.0`.

- **Added** `res:<type>:<id>` to `SYNC_TAG_PATTERN` / `TSyncTag`;
  `pageDependsOn` matches listed `res:` tags.
- **Added** plugin SDK `sync?` map on web and mobile registrations,
  `matchPluginSyncEntries()` (`src/plugin-sdk/sync-map.ts`).
- **Added** manifest types for C2 / C21â€“C25: `resourceFields`,
  `cacheCategories`, action-plannable `scheduledJobs`, `settings`,
  `rateLimits`, `jsonLogicOperations`, `listens`, `recurringJobs`,
  `timeoutSeconds`.
- **Added** web `IPluginApi` members `resources`, `settings`,
  `sectionAnchor`, optional `ui.ResourceUsageList`; types
  `IResourceUsage`, `IPluginSettingsView`. Mobile omits these.
- **Added** optional `content_ref` on form list rows, selected records,
  history revisions and form submit/update responses (C19).
- **Added** mobile host services, all optional on `IMobileHostServices` so a
  plugin feature-detects them (C27 to C29): `upload(req)` with
  `IMobileHostUploadRequest` / `IMobileHostUploadFile` (multipart through the
  host with its token; `invalid_upload` and `file_too_large` answer
  `{ ok: false, status: 0 }`), `requestPermission(kind)` with
  `TMobileHostPermission` (`microphone` | `camera`) and
  `TMobileHostPermissionState` (`granted` | `denied` | `blocked`),
  `openAppSettings()`, and `getPluginStorage(pluginId)` returning
  `IMobilePluginStorage` (device key-value store per server, user and plugin;
  not for secrets).
- **Added** `parseInlineRich`, `stripHtmlToText` and `IInlineNode` exported from
  `@tpfwb/shared/plugin-sdk` for native mobile plugin text (C30). They are
  the same functions as in `src/content/inlineFormat.ts`, not copies. The
  `IMobilePluginApi` comment now states the HTML rule: native text through
  these helpers; HTML in a plugin's own WebView through a sanitizer bundled
  there; web through `api.sanitizeHtml`.
- **Added** `'plugin'` to `TDataRevisionSource`: a plugin writes a data row through the revision door `plugin`; clients show "via plugin" in a record's history.
- **Changed** `MOBILE_RENDERER_VERSION` `0.3.0` to `0.4.0` (additive renderer
  feature). Plugins declare `>=` ranges in `compatibility.mobile`; a caret on
  `0.x` such as `^0.3.0` does not match `0.4.0`. `PLUGIN_API_VERSION` stays
  `0.2.0` (the 0.2.0 comment lists the new members).

### v1.30.0

Minor: language-independent sentinel as one named constant (task
`2026-11-24-language-independent`; pairs with backend 0.1.51, frontend 0.1.78,
mobile 0.1.40). Additive, no breaking change.

- **Added** `LANGUAGE_INDEPENDENT_ID` (`1`), `LANGUAGE_INDEPENDENT_LOCALE`
  (`'all'`) and `isLanguageIndependent()` from the package root (`src/content/
  languageIndependent.ts`). The backend `languages` row id 1 holds values that
  are the same in every language; it is not a real language.
- **Changed** `formRecordPrefill` to use `isLanguageIndependent` instead of a
  bare comparison with `1`. Behaviour unchanged.
Minor: plugin SDK additions for the SurveyJS 3 upgrade (pairs with the backend,
frontend and SurveyJS plugin releases of that work). Additive, no breaking change.

- **`IPluginApi.sanitizeHtml(html, mode)`.** The web host lends plugins its
  HTML sanitizer (`inline` or `block`), the same rules core pages use, so no
  plugin bundles its own DOMPurify. Not on `IMobilePluginApi`: React Native does
  not render HTML. A host must now provide it, so a plugin that calls it
  declares the first host version that does (`compatibility` in its manifest);
  on an older host it is undefined.
- **Plugin styles know their page.** `IPluginStyleProps.page:
  IPluginStylePage` (`id`, `languageId`, `preview`, `routeParams`), so a plugin
  names the page and the section in its calls and the server checks access and
  reads the section's settings itself (rule 7.7). With it,
  `IPluginStyleProps.pageModal` (`inModal`, `closeModal`) for a style shown in
  the page popup. Both are new required props: a plugin that reads them
  declares the first host version that passes them; an older host does not.
- **Plugin manifest: catalogue sections (rule 7.8, F112).** `IPluginManifest`
  gains `styleGroups`, `fieldTypes` and `fields`; `IPluginManifestStyle` gains
  `group`, `renamedFrom` and `fields` (the style's field list). The host
  installer writes these rows, tagged with the plugin id, so a plugin migration
  touches only the plugin's own tables. New exported types:
  `IPluginManifestStyleField`, `IPluginManifestStyleGroup`,
  `IPluginManifestFieldType`, `IPluginManifestField`. Additive; needs a minor
  version bump at release (the manifest JSON Schema changed).
- **Plugin styles can close their popup.** New `IPluginStyleProps` (the props
  the host passes to a plugin style component) with `pageModal:
  IPluginPageModal` (`inModal`, `closeModal()`), so a plugin closes the popup
  its page is shown in the way the core form does with `close_modal_on_save`.
  Additive.

### v1.29.0

Minor: live-sync follow-ups (task `2026-11-23-live-sync-follow-ups`; pairs with
backend 0.1.50, frontend 0.1.77, mobile 0.1.39). Additive, no breaking change.

- **Added** `LOCK_IDLE_ENDED_ERROR` (`lock_idle_ended`): `409` when a holder's own
  lock ended by idle expiry and they try to renew; data is `IPageLockStatus`;
  resume through take-over.
- **Added** `IPagePayload` and `pageFromPayload()` (payload `sync` wins, then
  `page.sync`; no page â†’ `null`; no sync â†’ page unchanged). Prefer these over
  client-local copies.
- **Changed** `IGetPageResponse` / `IResolvePageResponse` data to
  `{ page; sync?: ISyncBlock | null }`.
- **Added** schema-parity row for `responses/auth/events.json` â†”
  `IAuthEventsBootstrap`.

### v1.28.0

Minor: live-sync contract (task `2026-11-20-live-sync-and-edit-lock`; pairs with the
backend, frontend and mobile releases of the same task). Additive, no breaking change.

- **Added** `src/sync/` (exported from the root): `ISyncChangeMessage`, `TSyncTag`,
  `SYNC_EVENT_NAME` (`changed`), `SYNC_TAG_PATTERN`, `ISyncBlock` (`depends_on`,
  `valid_until`), `IAuthEventsBootstrap` (adds `syncTopics`; topics are `null` for a
  guest), `IPageDraftVersioned` (`draft_version`), `IStalePageVersionData`,
  `IPageLockStatus` / `IPageLockHolder`, and the error codes `page_version_required`,
  `stale_page_version`, `page_locked`.
- **Added** helpers `parseSyncMessage`, `parseSyncMessageJson`, `pageDependsOn` and
  `syncRefetchDelayMs` (random 0 to 300 ms for `changed`, 0 to 2000 ms for `valid_until`).
- **Added** header constants `HEADER_ACL_STAMP` (`X-Acl-Stamp`), `HEADER_PAGE_VIEW`
  (`X-Page-View`) and `HEADER_PAGE_VERSION` (`X-Page-Version`), and
  `ENDPOINTS.ADMIN_PAGE_LOCK` (`LOCK`, `TAKE_OVER`).
- **Added** optional `IUserData.acl_stamp` and `IPageContent.sync`.

### v1.27.0

Minor: role-scope permission names (pairs with core `0.1.48`, frontend `0.1.75`).
Breaking rename of client permission constants; no backward compatibility (pre-release).

- **Removed** `PERMISSIONS.ADMIN_CMS_PREFERENCES_UPDATE` (`admin.cms_preferences.update`):
  core 0.1.48 removes the permission (it guarded no route).
- **Removed** `PERMISSIONS.ADMIN_SETTINGS` (`admin.settings`) and
  `PERMISSIONS.ADMIN_AUDIT_VIEW` (`admin.audit.view`).
- **Added** `ADMIN_LANGUAGE_READ` / `ADMIN_LANGUAGE_UPDATE`
  (`admin.language.read` / `admin.language.update`), `ADMIN_AUDIT_READ`
  (`admin.audit.read`), and `ADMIN_SECTION_READ` (`admin.section.read`).
- No mobile-preview constant (shared never had one).

### v1.26.0

Minor: access cleanup contracts for page ACL and plugin public routes (pairs with
core `0.1.47`, frontend `0.1.74`).

- **Page ACL is one right.** `IPageItem` and `transformPageData` keep only
  `acl_select`. The leftover `acl_insert` / `acl_update` / `acl_delete` fields
  are removed (F03).
- **Plugin route `public`.** `IPluginManifestApiRoute` gains optional
  `public?: boolean`. A route needs a permission **or** `public: true`, never
  both and never neither (F09 / C3).

### v1.25.0

Minor: Entry List with Form is its own form (pairs with core `0.1.45`, frontend
`0.1.72`, mobile `0.1.37`).

- **`FORM_SECTION_STYLE_NAMES`.** Exported from the registry entry point and the
  package root: `['form-record', 'form-log', 'entry-record-form', 'entry-form-list']`
  as const, plus `TFormSectionStyleName`. The CMS add-section dialog uses it to
  hide these styles below an `entry-form-list`.
- **`IEntryFormListStyle` form fields.** The list carries the same form knobs as
  a form-record (`name`, save/update/cancel labels and colours, alerts,
  confirm, button layout, `redirect_at_end`) via `TEntryFormListFormFields`
  (`Pick` of `IFormRecordStyle`), so types cannot drift. Put the inputs
  directly inside the list; a nested form style is refused by the backend.
- **`data_table` on a list.** Empty: the list owns its table (created on first
  submit). Set to another table: read-only override (delete and quick actions
  only). Documented on `IFormListBaseStyle` and in `form_section_id` (own list
  id when the list writes; `null` for a foreign table or a data view).
- **Registry description** of `entry-form-list` updated to match.

### v1.24.0

- **Form list URL mode `history`.** `TFormListMode` and `FORM_LIST_MODES` include
  `history` so `?key.mode=history` opens a record on the history tab (with
  `showHistory: false` refused as `history_disabled`).

Entry lists with a form and read-only data views (pairs with core `0.1.44`,
frontend `0.1.71`, mobile `0.1.35`). New styles, DTOs, endpoint helpers and URL
helpers; three existing DTOs gain the record `version`. The server decides and
the clients draw: nothing here lets a client evaluate access, conditions,
filters or quick-action assignments.

**CMS app media and publish (F165â€“F166):** column format `image`; file/image cells
are `{ files: [{ index, name, mime?, size?, url }] }` (section-scoped URLs);
prefill keeps that shape (`asFilesCell`); `IFormFileFieldOp` for keep/remove/
replace; `ENDPOINTS.LISTS.CURRENT_FILE` and `ENDPOINTS.ADMIN_DATA_HISTORY.*`;
historical files may carry `url`; admin history response aliases;
`IEntryRecordStyle.fixed_filter`; schema-parity covers the five admin history
contracts.

- **Styles.** `'entry-form-list'` (forms, can have children: its inline form)
  and `'data-view'` (forms, can have children: the layout of one record, see
  below) are in `BASE_STYLE_REGISTRY`; the core catalog is now 93 styles.
  `IEntryFormListStyle`, `IDataViewStyle` and the shared base `IFormListBaseStyle`
  (configuration fields, `list_state`, `list_error`) join `TStyle`. A renderer map
  keyed by every `TStyle` (web and mobile) must add both styles.
- **Data view row templates.** `TFormListLayout` is `'table' | 'cards' | 'custom'`.
  With `custom` the sections placed inside a `data-view` are the template of ONE
  record: the server renders them per record into `IFormListRow.sections`
  (`TStyle[]`, tokens, translations and conditions already resolved) and the page
  carries no children for the view. `IFormListInfo` gains `row_css` (the classes of
  the element that holds the records, web only) and `has_template` (a `custom`
  layout without sections is drawn as cards); `IDataViewStyle` gains `list_row_css`.
  Clients render `sections` like any other sections and evaluate nothing.
- **List DTOs** (`src/types/api/form-lists.ts`, exported from the package root):
  `IFormListState` (list, columns, controls, served state, capabilities, rows,
  pagination, selected record), `IFormListError`, the quick-action, history,
  version, comparison and restore requests/responses, and the two error payloads
  `IFormStaleVersionData` (409 `stale_version`: nothing written, keep the draft)
  and `IFormListRestoreBlockedData` (422 `restore_blocked`).
- **Endpoints.** `ENDPOINTS.LISTS` builds the state, quick-action, history,
  version, comparison, restore and historical-file routes. A list has no create,
  update or delete route of its own: writes keep using `ENDPOINTS.FORMS`.
- **URL helpers** (`src/content/formListState.ts`), the same grammar the server
  parses (`<key>.page`, `.q`, `.sort`, `.f.<id>`, `.record`, `.mode`):
  `parseFormListQuery` (strict, mirrors the backend parser rule for rule),
  `encodeFormListQuery`, `formListQueryString` (keeps every foreign parameter),
  `applyFormListUrlChange`, `nextSortOnHeaderClick`, `pickFormListQuery` (the raw
  pairs a client forwards to `/pages/by-keyword` and `/pages/resolve`) and
  `formListCacheKey` (API base, account or guest, language, platform, page,
  section, the declared route of the page and the normalized list parameters;
  the last part is always the list's own state).
- **Route of a page in a list state request.** A record template can read
  `{{route.record_id}}` of a page with a route, so the state of a list depends on the
  route. `formListRouteQuery(page.route_params)` returns the `route[<name>]=<value>`
  pairs of `GET /lists/{id}/state` (sorted, percent-encoded, at most
  `FORM_LIST_MAX_ROUTE_PARAMS`, values up to `FORM_LIST_MAX_ROUTE_VALUE_LENGTH`
  characters; `''` for a page without a route), and `IFormListCacheScope.route` puts
  the route into the cache key, so `/team/3` and `/team/4` never share a list state.
  The server does not believe the parameters: it checks them against the routes of the
  page (`400 route_mismatch` / `invalid_route`).
- **Form DTOs.** `IFormSubmitData.version` and `IFormUpdateData.version` are now
  required (the backend always sends the record version); `IFormDeleteResponse.data`
  is `IFormDeleteData` (`record_id` and `version`, the old `success` and `message`
  stay as optional legacy keys). Code that builds submit/update results itself
  (tests, mocks) must add `version`.
- **Strict record versions.** `IFormUpdateRequest.expected_version` and
  `IFormDeleteRequest.expected_version` are **required**, like
  `IFormListQuickActionRequest.expected_version` (and the `expected_version` of a
  real restore): core `0.1.44` refuses an interactive update, delete, quick action
  or restore that names no record version, or one that is not a whole number of at
  least 1, with 400 `expected_version_required` / `invalid_expected_version`
  before anything is stored, uploaded or scheduled. The request schemas keep the
  field optional only so the refusal can carry its reason. Code that builds these
  requests itself (clients, tests, mocks, plugins) must send the version it last
  received.
- **Where the classic record styles read the version.** The page says it, next to the
  record (core `0.1.44` builds it with the page): `IFormRecordPrefill.version`
  (`parseFormRecordPrefill` reads `_version` from the prefilled rows of a
  `form-record` / `entry-record-form`; `_version` is skipped in
  `FORM_RECORD_PREFILL_SKIP_FIELDS`, so it never becomes a form field and is never
  written back), `IEntryTableEntry._version` (rows that offer edit or delete) and
  `IEntryRecordDeleteStyle.record_version` (digits, next to `record_id`). Read a
  version with `asRecordVersion` (a whole number of at least 1, a number or digits);
  an absent one means the page offered none.
- **The page version a request acts on.** `IFormEffectiveContext` (`preview?:
  boolean`) is part of every write request (`IFormSubmitRequest`,
  `IFormUpdateRequest`, `IFormDeleteRequest`, `IFormListQuickActionRequest`,
  `IFormListRestoreRequest`) and of the history and comparison queries. Send it
  exactly when the person looks at the draft of the page; without it the
  published version decides, also for a signed-in person. The client never
  decides what is allowed: the server judges the request by the same inputs,
  conditions, list properties and quick actions as the page it served.
- **Refusals.** `IFormInvalidData`, `IFormInputError` and `TFormInputRule` describe
  the 422 `invalid_form_data` answer (a value breaks the rules of the CURRENT
  form; the whole write is refused, nothing is stored, uploaded or scheduled);
  `getFormInvalidData(error)` reads it. `TFormWriteRefusalReason` lists the
  `data.reason` values of the other write refusals (400, 401, 403, 404, 409): a
  client branches on the reason, never on the message.
- `scripts/check-schema-parity.mjs` checks 25 more backend contracts (51 in all):
  every list shape, the list error, the delete result and the new requests.
- **Fix.** `FORM_RECORD_PREFILL_SKIP_FIELDS` now also skips `id_action_trigger_types`,
  the spelling the data store and the list engine use (only the old
  `id_actionTriggerTypes` was skipped). A client that sends the prefilled record
  back as the form data (the mobile app) wrote the trigger type into the form
  and the server refused the save ("not allowed in form data").

### v1.23.0

Additive "about the platform" contract (pairs with core `0.1.43`, frontend
`0.1.70`, mobile `0.1.34`). The payloads only gain keys; nothing is renamed or
removed. Code that builds `IVersionStyle` or `ISystemVersion` objects itself
(tests, mocks) must add the new keys, because the backend always sends them.

- `IAboutItem` (`{ name, version: string | null, license: string | null }`) and
  `IPlatformAbout` (`{ detail, product, frameworks, plugins, libraries }`),
  exported from the package root. `version` is `null` unless the caller may see
  exact versions (`detail`, decided by the backend from `admin.system.read`).
- `IVersionStyle.about: IPlatformAbout` â€” the block the backend fills on every
  `version` section after the page cache is read. `IVersionStyle` also gets the
  translatable heading fields `title`, `label_frameworks`, `label_plugins`,
  `label_libraries`, `label_web`, `label_app`, `label_filter` and
  `label_no_match`. The old "candidate to be removed" comment is gone: the
  `version` style is a both-platform style.
- `ISystemVersion.frameworks` and `ISystemVersion.libraries` (`IAboutItem[]`):
  `GET /admin/system/version` now lists the server parts and the backend's
  direct dependencies with exact versions.

### v1.22.1

- `IFileInputStyle.files_public?` â€” `'1'` makes the field's uploaded files
  readable by anyone; off by default.

### v1.22.0

Additive auth rate-limit contract (pairs with the core login/2FA brute-force
limiter that answers `429` with `data.retry_after`).

- `ILoginStyle.alert_rate_limited?`, `ITwoFactorAuthStyle.alert_rate_limited?`
  and `IResetPasswordStyle.alert_rate_limited?` â€” translatable CMS message shown
  when sign-in or a password-reset request is rate-limited; `{minutes}` is
  replaced with the remaining wait.
- `getRateLimitRetryAfter(error)` â€” seconds to wait for an axios-style 429
  (`data.retry_after`, else the `Retry-After` header), `null` otherwise.
- `formatRateLimitMessage(template, seconds)` + `DEFAULT_RATE_LIMIT_MESSAGE` â€”
  fills `{minutes}` (rounded up, at least 1) so web and mobile render the same text.

### v1.21.7

Additive page-content contract for the unreleased wave (pairs with core
`0.1.36`, frontend `0.1.63`, mobile `supports.core >=0.1.36`). Published as a
**new patch** because `1.21.6` is already immutable on npm.

- `IPageContent.should_fallback?: boolean` â€” when `true`, the web frontend
  redirects to the static `/auth/*` fallback for system pages missing their
  functional section. Emitted by core `>=0.1.36` only for the fallback-check
  keyword set. Absence means the page does not participate in static fallback;
  consumers must not infer fallback from empty `sections`.

### v1.21.6

Unreleased wave cleanup (pairs with core `0.1.36`, frontend `0.1.63`, mobile
`supports.core >=0.1.36`). Pin consumers to **`1.21.7`** (or at least
`1.21.6` for resolve/prefill helpers; `should_fallback` typing requires
`1.21.7`).

#### Release tag warning (manual admin)

Do **not** use shared `2.x` / `3.x` tags or npm versions from this feature-branch
history for this release. The wave was republished on the `1.21.x` line
(`1.21.5` catalog, `1.21.6` cleanup). Review and remove any local/remote
`v2.*` / `v3.*` tags that may still exist from staging commits
(`v2.0.0`, `v2.1.0`, `v2.2.0`, `v3.0.0`, `v3.0.1`) before publishing â€” do not
delete tags from automation; handle them manually in the shared repository.

#### Canonical public page resolve helper

- `buildPagesResolveUrl` / `buildPagesResolvePath` / `buildPagesResolveQuery` /
  `normalizePagesResolvePath` â€” single encoding for `path`, `language_id`, and
  `preview` used by frontend SSR, frontend browser client, and mobile.
- `ENDPOINTS.PAGES.RESOLVE_ROUTE` is the static `/cms-api/v1/pages/resolve`
  path; the old `ENDPOINTS.PAGES.RESOLVE(path)` builder is removed (no alias).

#### Form-record prefill

- `parseFormRecordPrefill` + `flattenFormRecordPrefillValues` â€” shared
  `section_data` â†’ form prefill map (web + mobile).

#### Preview bridge

- `IPreviewNavigatedMessage.path` â€” optional public CMS path so the shell can
  re-resolve parameterized routes via `/pages/resolve`.

### v1.21.5

Single publish of the DB-routing / CMS-apps / navigation / entry-binding wave
(previously staged as v2.0.0â€“v3.0.1 on this branch). Pairs with core `0.1.36`,
frontend `0.1.63`, and mobile consumers of this package.

#### Entry table rename (breaking)

**`show-user-input` renamed to `entry-table`.**

The built-in admin CRUD grid style is now `entry-table` (backend migration
renames the `styles` row in lockstep; sections keep their `id_styles` FK, so
no content migration is needed).

- `IShowUserInputStyle` -> `IEntryTableStyle` (`style_name: 'entry-table'`),
  `IShowUserInputEntry` -> `IEntryTableEntry`. No aliases are kept â€” consumers
  must update imports and dispatcher keys.
- `IEntryTableEntry` gains `_can_edit?: boolean` (server-computed per-row edit
  permission, mirroring `_can_delete`; same rule as `updateForm`: own record
  always editable, foreign records need the table UPDATE permission on a
  shared section).
- `STYLE_REGISTRY`: key `show-user-input` -> `entry-table`.
- `fields_map` / `fields_map_labels` helpers: `parseFieldsMapCatalog`,
  `parseFieldsMapLabels`, `serializeFieldsMapCatalog`, `serializeFieldsMapLabels`,
  and `FIELDS_MAP_STYLE_CONFIG`.

#### Entry list / record / form binding

- `IEntryListStyle` / `IEntryRecordStyle` gain field-based binding:
  `data_table`, `own_entries_only`, `filter`, `scope`; plus `load_as_table` /
  `selected_columns` (list).
- `IEntryRecordStyle` uses `load_record_from` (route-param name, same contract
  as `IEntryRecordFormStyle`) â€” not author `filter` / `url_param`.
- New `IEntryRecordFormStyle` (`style_name: 'entry-record-form'`) with
  `load_record_from` for dual-route create/edit.
- `IFormRecordStyle` gains optional `load_record_from` + `own_entries_only`.

#### CMS apps contract

- New `ICmsApp` / `ICmsAppDetail` / `ICmsAppSummary`, `ICmsAppPage`
  (`ICmsAppAssignedPage` alias), and `TCmsAppRole` plus
  `CMS_APP_ROLES` / `CMS_APP_PRIMARY_ROLES` for Host Admin CMS app shells.
- `PERMISSIONS` gains `ADMIN_CMS_APP_READ|CREATE|UPDATE|DELETE`
  (`admin.cms_app.*`) â€” separate from `admin.page.*`.

#### User-owned option labels

- New option catalog/label types and `parseOptionCatalog`,
  `parseOptionLabels`, `resolveOptions`, `resolveOptionLabel`,
  `parseOptionCodes`, and `resolveOptionValueLabels` helpers.
- Legacy `{value,text}` / `{value,label}` catalogs retain their display labels;
  resolution follows active language, fallback language, legacy label, then code.
- `OPTION_STYLE_CONFIGS` is the shared select/radio/combobox/segmented-control
  registry used by web/mobile renderers and the multilingual admin editor.
- Form style contracts gain translatable `option_labels`.
- Mobile adapter types support disabled select options.

#### Navigation (strict contract)

- Strict `INavigationMenuItem` (every key always present). Items gain
  `description`, `aria_label`, and `layer` (`'top' | null`).
- `INavigationMenu` drops free-form `config`; footer layout is a preset
  (`columns` / `inline`) on `preset` (`TWebFooterPreset`).
- Modules: `headerLayers`, `footerPreset`, `activeTrail`, `navigationBundle`
  (`tpfwb/navigation-bundle` **v2.0**), `branchNav` /
  `resolveWebBranchNavContext`, `TNavigationChildrenNavMode`.
- `INavigationMenu.show_pager` / item override; `IBranchNavContext.showPager`.
- `INavigationBranding` on `INavigationPayload.branding` (`logo_url`,
  `logo_alt`, `link_url`) plus `logo_size` / `logo_variant` and
  `resolveBrandingPresentation` / `NAVIGATION_BRANDING_LOGO_HEIGHTS`.
- Path-based mobile preview navigation commands; DB-driven public routing
  types (`GET /pages/resolve` metadata).

### v1.21.4

**Menu-builder payload slimming (patch)** â€” align shared navigation types with the
backend menu-builder contract. `INavigationMenuItem` drops virtual/exclusion
fields (`is_virtual`, `child_source`, `description`, `aria_label`) and keeps
item-level `icon` / `mobile_icon`; page refs no longer carry icons.
`getNavigationItemAriaLabel` falls back to the visible label only.
`TNavigationChildSource` is removed. Menu item ids are numeric only.

### v1.21.3

**Publish fix (patch)** â€” rebuild `dist/` so the published tarball includes the
root exports consumers already import from `@tpfwb/shared`: `ENDPOINTS`,
`API_VERSION_PREFIX`, `transformPageData`, navigation menu helpers
(`getNavigationItemHref`, `resolveWebBranchNavGroup`, `resolveHolderRedirectPath`,
â€¦), and related types. The v1.21.2 npm artifact shipped a stale build missing
those symbols even though the source and changelog were already present.

### v1.21.2

**Menu-builder navigation depth and accessibility (patch)** â€” additive helpers for
menu depth limits and item labelling. `resolveMenuMaxDepth` and
`clampMenuItemsAtDepth` normalise `INavigationMenu.max_depth` (null/0 = unlimited)
and strip nested children beyond the configured depth for dropdown/mega renderers.
`getNavigationItemAriaLabel` resolves `aria_label` with a fallback to the visible
label. `INavigationMenu` gains optional `config` for menu-level presentation
settings from the backend payload.

### v1.21.1

**Menu-builder navigation helpers (patch)** â€” additive navigation utilities for
mobile bottom tabs and cross-menu page lookup. `findPageRefInNavigationPayload`
resolves `INavigationResolvedPageRef` metadata from any public menu tree;
`findNearestBottomTabMenuItemForPage` and `isBottomTabMenuItemActive` drive
nested bottom-tab active state (ancestor tab stays active for descendant paths).
`searchMenuPagesInPayload` now honours `payload.search.min_chars` before
returning hits. Regression tests assert legacy `TWebNavRender` /
`TMobileNavRender` option lists are not re-exported from the package root.

### v1.21.0

**Menu-builder navigation contract (breaking cleanup)** â€” replaces the page-level
`web_nav_render` / `mobile_nav_render` model with first-class menu payloads and
web header presets. The `navigation` module now exports `TWebHeaderPreset`,
`INavigationPayload`, menu-tree helpers (`flattenMenuItems`,
`isPageOnMobileMenu`, `isPageOnWebMenu`, `searchMenuPagesInPayload`),
mobile branch navigation (`resolveMobileSegmentGroup` with self-segment support
when a tab page has content), and `isOnAnyMobileMenuFromPayload`. The legacy
`TWebNavRender` / `TMobileNavRender` types remain exported only for archived
consumers; new work must use menu-builder contracts.

### v1.20.0

**CMS-in-CMS modal contract (sizing + form/list actions)** â€” additive contracts
for the open-in-modal UX. `IPageContent` (`src/types/pages.ts`) gains the
optional `modal_width` and `modal_height` fields (a CSS length such as `'80%'` /
`'640px'`, or `'auto'`; `null`/absent means the frontend default of 80% and the
web modal caps `auto` at 90% of the viewport). The form/list style contracts
(`src/types/styles/forms.ts`) carry the modal-action fields consumed by the web
renderers: `close_modal_on_save` + `redirect_on_save` (form-log / form-record)
and `add_url` + `edit_url` (show-user-input). All additions are optional/new, so
`^1.x` consumers are unaffected.

### v1.19.0

**Navigation rendering + page icons contract (navigation pages)** â€” additive
contracts for the configurable navigation-rendering model and the web/mobile
page-icon fields. `IPageItem` and `IPageContent` (`src/types/pages.ts`) gain the
optional `icon`, `mobile_icon`, `web_nav_render`, and `mobile_nav_render`
fields, and `transformPageData` now passes them through. A new `navigation`
module (`src/navigation/`) is exported from the package root with:

- `TWebNavRender` (`header-dropdown | tabs | sidebar-drawer | hero-cards`) and
  `TMobileNavRender` (`segmented-tabs | bottom-tabs | drawer | hero-cards`) plus
  their value lists, defaults (`DEFAULT_WEB_NAV_RENDER` = `tabs`,
  `DEFAULT_MOBILE_NAV_RENDER` = `segmented-tabs`, global defaults
  `header-dropdown` / `bottom-tabs`), option metadata (`WEB_NAV_RENDER_OPTIONS`,
  `MOBILE_NAV_RENDER_OPTIONS`), and `resolveWebNavRender` / `resolveMobileNavRender`.
- The curated mobile icon set (`MOBILE_ICON_SET`, `MOBILE_ICON_NAMES`,
  `DEFAULT_MOBILE_ICON`, `resolveMobileIcon`) â€” lucide names shared by the admin
  picker and the mobile renderer so they never drift.
- The shared menu-visibility predicate (`isMenuVisible`,
  `getMenuVisibleChildren`, `isNavigationPage`) used by web + mobile menus and by
  the automatic virtual-navigation decision.

All additions are optional/new, so `^1.x` consumers are unaffected.

### v1.18.0

**DB-driven public routing types (issue #30)** â€” additive contracts for the new
backend public-routing resolver. `IPageContent` (`src/types/pages.ts`) gains the
optional route metadata `route_params` (`Record<string, string>`),
`matched_url_pattern`, and `canonical_url`; a new `IResolvePageResponse`
(`src/types/api/page.ts`) types the `GET /cms-api/v1/pages/resolve` payload; and
`PAGES.RESOLVE` is added to the endpoint registry (`src/api/endpoints.ts`). The
resolved dynamic URL params surface to interpolation as `{{route.<snake_case>}}`.

All additions are optional/new, so `^1.x` consumers are unaffected. Pairs with
core `0.1.31`, frontend `0.1.57`, and mobile `0.1.31`.

### v1.17.1

**`IShowUserInputStyle.field_labels`** â€” adds the optional header map
`field_key => display_name` the backend now sends with `show-user-input` entries
(host issue #56 v2). Rows are keyed by the immutable data-column `field_key`, so
the renderer reads `field_labels` to show the human column label in the table
header; renaming a column relabels the header automatically, and `fields_map`
stays an explicit override. Additive only â€” the field is optional, so `^1.x`
consumers and older hosts (which omit it) fall back to the raw key and are
unaffected.

#### Added (additive, non-breaking)

- **`IShowUserInputStyle.field_labels?: Record<string, string>`** â€” `field_key`
  to `display_name` map for `show-user-input` headers (issue #56 v2).

### v1.17.0

**Mobile host-navigation capability** â€” adds the optional
`IMobileHostServices.navigate(target, external?)` so a plugin's mobile package can
honour an in-content redirect (e.g. a survey's "redirect on completion") through
the host router instead of touching `window.location`. The host owns the router,
so it routes an internal CMS page keyword / in-app path through its own navigation
stack and only leaves the app for an explicit external URL â€” keeping redirects
correct in BOTH the native app and the CMS web preview iframe (where a raw
`location` assignment navigates and breaks the embedded frame). Additive only â€”
the method is optional, so `^1.x` consumers and older hosts/plugins are unaffected.

#### Added (additive, non-breaking)

- **`IMobileHostServices.navigate?(target, external?)`** â€” optional host-owned
  navigation; a plugin MUST feature-detect (`if (host.navigate)`) and degrade
  gracefully on an older host.
- **`MOBILE_RENDERER_VERSION`** bumped `0.2.0 -> 0.3.0` (additive renderer
  feature). Plugins that need host navigation declare `compatibility.mobile`
  including `0.3.0`; they gate against it through `isMobileRendererCompatible`.

### v1.16.0

**Mobile host-services bridge** â€” a typed contract so a plugin's mobile package
routes protected API calls through the native host (which owns the access token,
the single 401-refresh round-trip, and session-expiry) instead of injecting raw
tokens into plugin/WebView code. Additive only â€” new `plugin-sdk` module +
exports â€” so `^1.x` consumers are unaffected; the SurveyJS mobile WebView
renderer (`@tpfwb/pl-survey_js-mobile`) and the mobile host adopt it.

#### Added (additive, non-breaking)

- **`plugin-sdk/host-services.ts`** new exports (via `@tpfwb/shared/plugin-sdk`):
  - `IMobileHostServices` (`apiBaseUrl()`, `getAccessToken()`, `request()`),
    `IMobileHostRequest`, `IMobileHostResponse<TData>`, `TMobileHostMethod`;
  - the singleton registry `setMobileHostServices()` / `getMobileHostServices()`
    (host registers at boot; the plugin consumes at runtime).
- **`MOBILE_RENDERER_VERSION`** bumped `0.1.0 -> 0.2.0` (additive renderer
  feature). Plugins declaring `compatibility.mobile: ^0.2.0` gate against it
  through `isMobileRendererCompatible`.

### v1.15.3

**Live Preview shared theme + language sync** â€” extends the bridge contract so a
colour-scheme / language change in either preview pane (the inline web pane or
the embedded mobile frame) is mirrored in the other. Additive only â€” two new
message types + payload â€” so `^1.15.x` consumers are unaffected; the frontend
(`>=0.1.39`) and mobile (`>=0.1.17`) Live Preview adopt it.

#### Added (additive, non-breaking)

- **`types/preview-bridge.ts`** new exports:
  - message types `PREVIEW_BRIDGE_MESSAGE.SET_PREFERENCES` (shell â†’ frame) and
    `PREVIEW_BRIDGE_MESSAGE.PREFERENCES_CHANGED` (frame â†’ shell);
  - the shared payload `IPreviewPreferences` (`colorScheme` +
    cross-platform `locale`) and `TPreviewColorScheme` (`light` / `dark` /
    `auto`, 1:1 with Mantine + the mobile theme store);
  - the message shapes `IPreviewSetPreferencesCommand` /
    `IPreviewPreferencesChangedMessage`, both added to the `TPreviewBridgeMessage`
    union and validated by `isPreviewBridgeMessage`. Covered by the bridge tests.

### v1.15.2

**Live Preview bridge contract** â€” the `postMessage` protocol that keeps the CMS
**Live Preview** shell and its two embedded frames (web frontend +
`tpfwb-mobile-preview`) on the same page. Clicking a link in one frame reports
the navigation up to the shell, which drives the other frame to the same CMS
keyword (with a per-frame loop guard). Additive only â€” new module + exports â€” so
`^1.15.x` consumers are unaffected; the frontend (`>=0.1.35`) and mobile
(`>=0.1.14`) Live Preview adopt it.

#### Added (additive, non-breaking)

- **`types/preview-bridge.ts`** (re-exported from the root): the single source of
  truth for the bridge protocol â€”
  - message-type constants `PREVIEW_BRIDGE_MESSAGE` (`READY` / `NAVIGATED` /
    `NAVIGATE`) + `TPreviewBridgeMessageType`;
  - activation/origin query-param names `PREVIEW_SHELL_PARAM` (`previewShell`) and
    `PREVIEW_PARENT_ORIGIN_PARAM` (`parentOrigin`);
  - payload shapes `IPreviewReadyMessage`, `IPreviewNavigatedMessage`,
    `IPreviewNavigateCommand`, the `TPreviewBridgeMessage` union, and
    `TPreviewFrameSource`;
  - runtime helpers `isPreviewBridgeMessage(value)` (defensive guard for
    `event.data`) and `previewKeywordFromPath(path)` (web/mobile paths â†’ the same
    keyword sync unit). Covered by `types/__tests__/preview-bridge.test.ts`.

### v1.15.1

Mobile preview RN/Expo provenance parity **plus the CMS-driven mobile-preview
update contract**. Promotes the React Native / Expo SDK versions to **top-level**
canonical fields on the mobile-preview release descriptor and adds the matching
plugin-compatibility axes, so the TPF Workbench Manager's dual-axis plugin gate reads
one canonical location across every repo (mobile CI emitter, registry assembler,
manager schema). It also adds the System-Maintenance contracts that let the CMS
show the provisioned preview version and request a compatible mobile-preview
update/enable (mirroring the frontend-only update flow). All additions are
additive (optional fields / new types / a widened union arm), so `^1.14.25`
consumers are unaffected.

#### Added (additive, non-breaking)

- **Mobile-preview update flow contracts** (`types/api/system.ts`):
  `SYSTEM_ENDPOINTS.UPDATE_MOBILE_PREVIEW_{RELEASES,PREFLIGHT,REQUEST}`, the
  `IMobilePreviewUpdateRequest` body, and the `IMobilePreviewUpdate{Releases,
  Preflight,Request}Response` aliases â€” the CMS analogue of the frontend-only
  update surface. Requesting a preview onto an instance that has none doubles as
  the enable/bootstrap path the TPF Workbench Manager provisions.
- **`ISystemVersion.mobile_preview_version`** â€” the provisioned
  `tpfwb-mobile-preview` image version surfaced in System Maintenance
  (`unknown` until the manager stamps `TPFWB_MOBILE_PREVIEW_VERSION`,
  `not_installed` when no preview is provisioned).
- **`IUpdateStatus.target_mobile_preview_version`** â€” the targeted preview
  version for a `mobile-preview`-kind operation (`null` otherwise).

#### Changed (additive, non-breaking)

- **`TUpdateKind` widened to include `'mobile-preview'`** (`types/api/system.ts`)
  alongside `'core' | 'frontend'`, and **`ICompatibilityError.component`** gains
  the `'mobile-preview'` arm so the standardized compatibility-error object can
  describe a preview â‡„ core block. Existing `'core' | 'frontend'` consumers keep
  working (the new arm is only emitted for preview operations).

- **`MobilePreviewRelease.reactNativeVersion?` + `.expoSdkVersion?`**
  (`types/distribution.ts`) â€” the canonical top-level React Native / Expo SDK
  versions the image was built with, mirroring the registry
  `mobile-preview-release.schema.json` and the manager's internal schema. The
  existing `builtFrom.{reactNative,expoSdk}` stay as raw build provenance; the
  manager gates a plugin's RN/Expo range against the top-level values.
- **`PluginRelease.compatibility.reactNative?` + `.expoSdk?`**
  (`types/distribution.ts`) â€” the RN/Expo runtime axes a plugin's native bundle
  targets, gated against the resolved preview image's `reactNativeVersion` /
  `expoSdkVersion` (parallel to the existing `compatibility.mobile` renderer
  axis; web-only plugins omit all three).

### v1.14.25

Mobile preview service contracts. Adds the cross-repo types for the new
`tpfwb-mobile-preview` image + the CMS mobile preview session auth surface,
and introduces the mobile-renderer compatibility axis consumed by the TPF Workbench
Manager preflight. All additions are additive (optional fields / new types), so
existing consumers are unaffected.

#### Added

- **`MobilePreviewRelease`** (`types/distribution.ts`) â€” the
  `tpfwb-mobile-preview-release` descriptor (peer of `FrontendRelease`),
  including `mobileRendererVersion` and the curated `bundledPlugins[]`
  (`BundledPluginRef`).
- **Preview session DTOs** (`types/api/mobile-preview.ts`) â€”
  `IMobilePreviewSessionRequest/Response`, `IMobilePreviewExchangeRequest/Response`,
  and `MOBILE_PREVIEW_ENDPOINTS` (admin mint + public exchange).
- **`MOBILE_RENDERER_VERSION`** constant + **`isMobileRendererCompatible()`**
  helper (`plugin-sdk`) â€” the mobile renderer contract version a plugin's
  `compatibility.mobile` range targets.

#### Changed (additive, non-breaking)

- `RegistryIndex.mobilePreview?` + `IPluginRegistry.mobilePreview?` â€” additive
  release-ref array (registry `schemaVersion` 1.1; older managers ignore it).
- `InstanceVersions.mobilePreview?`, `InstanceImages.mobilePreview?`,
  `InstanceLock.core.mobilePreviewImageDigest?` â€” per-instance pin fields.
- `PluginRelease.compatibility.mobile?`, `IPluginRelease.compatibility.mobile?`,
  and `IPluginManifestCompatibility.mobile?` â€” the new mobile-renderer axis.

### v1.14.24

Semantic mapper cleanup â€” remove the legacy `shared_intent` field and related
fallback mappings that were kept for backward compatibility. The live catalog
uses `color` and `variant` as the cross-platform appearance fields, so the
intent path is dead code. This is a pure cleanup with no runtime behaviour
change (no catalog data uses `shared_intent`).

#### Removed (`theme/semantic.ts`)

- **`TSemanticIntent` type** and **`SEMANTIC_INTENTS` constant** â€” the intent
  taxonomy (`primary`/`secondary`/`success`/`warning`/`danger`/`neutral`) is no
  longer part of the shared contract.
- **`mapIntentToHeroUiColor`** â€” mapped intent tokens to HeroUI Native colors.
- **`mapIntentToHeroUiButtonVariant`** â€” mapped intent tokens to HeroUI Native
  button variants.
- **`mapIntentToMantine`** â€” mapped intent tokens to Mantine color/variant pairs.
- **`ISharedStyleProps.intent`** â€” the intent field is removed from the shared
  props interface.
- **Intent fallback logic** from `resolveSharedStyleProps`,
  `toMantineSemanticProps`, and `toHeroUiSemanticProps` â€” the mappers now read
  only `color` and `variant`.

#### Removed (`types/styles/composite.ts`)

- **`IListStyle.web_spacing`** â€” unused web-only spacing field; list spacing is
  the portable `spacing` field from `IStyleWithSpacing`.
- **Unused `TMantineSpacing` import** â€” no longer needed after removing
  `web_spacing`.

#### Changed

- **Comment updates** across `theme/semantic.ts`, `theme/tokens.ts`,
  `types/mantine/common.ts`, and `types/styles/base.ts` to reflect that
  cross-platform fields are now unprefixed (not `shared_*`) and to remove
  stale migration references (e.g., RF-15).

### v1.14.23

Contract tidy on the back of the cross-repo style audit (no runtime behaviour
change).

#### Removed

- **`IImageStyle.height` / `IImageStyle.width`** â€” orphan optional fields with no
  backing catalog field (image sizing is web-only via `web_width`/`web_height`).
  No renderer read them as typed props; the mobile renderer's dead
  `width`/`height` fallback was dropped in the same wave.

#### Changed

- `rich-text-editor` registry description updated â€” it is a native inline-format
  toolbar **editor** on mobile, not the old "READ-ONLY viewer on mobile v1".
- `media.ts` interface closings reformatted (`;}` on one line â†’ `;` + `}` on its
  own line) so line-based tooling (e.g. the backend style-field audit parser)
  reads each interface cleanly.

### v1.14.22

Field-naming unification (Option B): the `shared_*` field-name prefix is dropped
so that **no prefix = applies to both platforms**. `shared_*` (cross-platform
presentation) and the unprefixed `common` fields (cross-platform behaviour) were
the same scope, so the prefix was redundant. Backend migration
`Version20260622165615` renames the catalog in lockstep; consumers read the new
unprefixed field names. Pre-1.0 coordinated breaking change.

#### Changed

- **47 `shared_*` style props renamed to unprefixed** across the style
  interfaces (`size`, `spacing`, `radius`, `color`, `variant`, `gap`, `cols`,
  `justify`, `align`, `direction`, `wrap`, `full_width`, `orientation`,
  `multiple`, `clearable`, `searchable`, `max_length`, `min_rows`/`max_rows`,
  `mih`/`miw`/`mah`/`maw`, `grid_*`, `buttons_*`, `btn_*_color`, `text_align`,
  `vertical_spacing`, `line_clamp`, `label_position`, `with_close_button`,
  `*_variant`, â€¦). The rule is now: no prefix = both platforms (translatable
  when `display=1`), `web_`/`mobile_` = platform-specific.

#### Kept (reserved-name exceptions)

- **`shared_height`, `shared_width`, `shared_icon`** keep their prefix. The bare
  names `height`/`width`/`icon` already exist as **page-type** fields in the
  globally-unique backend `fields` table (page `icon` is live on real pages), so
  these three style fields cannot drop the prefix without a collision.

### v1.14.21

Style authoring upgrade contracts for the form / notification / show-user-input
styles (approved `/style` run, 2026-06-22). All additions are optional and the
two notification renames are pre-1.0 portability promotions; consumers read the
new field names.

#### Added

- **`IFormStyle.title` + `description`** â€” optional auto-styled heading/subtitle
  rendered above `form-record` / `form-log` when set (empty = unchanged).
- **`IFormStyle.alert_success_title` + `alert_error_title`** â€” translatable
  headings for the success/error alerts (were hardcoded `Success`/`Error`).
- **`IFormStyle.confirm_submit` + `confirm_message`** â€” optional
  confirm-before-save dialog (off by default).
- **`IShowUserInputStyle.title` + `empty_text`** â€” optional heading and a
  configurable empty-state message (was hardcoded `No entries found.`).

#### Changed

- **`INotificationStyle`** â€” `web_left_icon` â†’ **`shared_icon`** and
  `web_notification_with_close_button` â†’ **`shared_with_close_button`**: the icon
  and dismiss toggle are now portable so the mobile renderer honours them too.
  (`web_left_icon` stays a web-only field on the other 15 styles that use it.)

### v1.14.20

Type-contract drift fixes for three styles, reconciling the `@tpfwb/shared`
interfaces with the live `admin/styles/schema` catalog. All additions are
optional fields the DB already returns, so the contract stays backward
compatible.

#### Added

- **`IResetPasswordStyle.shared_color`** â€” the `reset-password` style has a
  `shared_color` field in the CMS (the submit/link-button accent, default
  `blue`), which the web `ResetPasswordStyle` renderer already reads via an
  inline cast. Typing it removes the cast and documents the cross-platform
  button colour.
- **`IValidateStyle.label_timezone`** â€” the `validate` activation form renders a
  timezone select for anonymous users; its label field existed in the DB but was
  missing from the type.
- **`IShowUserInputStyle.data_table`** â€” the `show-user-input` style binds to a
  source data table (`data_table`, common scope); the field was in the DB and
  documented in the reference but missing from the type.

### v1.14.19

Fixes for the select renderers (web label + mobile multi-select), both additive
so the contract stays backward compatible.

#### Added

- **`ISelectStyle.label`** â€” the `select` style has always had a `label`
  (markdown-inline, content scope) field in the CMS, but the type omitted it, so
  the web `SelectStyle` renderer never displayed it. Typing it lets the frontend
  render the label like every other form field.
- **`IMobileSelectProps.multiple`** â€” multi-select mode for the mobile select
  adapter (CMS `is_multiple`). The contract value stays a single string, now a
  comma-separated list in multiple mode; the adapter maps it to HeroUI Native's
  `selectionMode="multiple"`.

### v1.14.18

Mobile-only capability pass (backend migration `Version20260622145334`): HeroUI
Native props that have no web/Mantine equivalent, exposed as `mobile_*` CMS
fields so authors configure the native look from the CMS. The web renderer
ignores `mobile_*`. All additions are optional, so the contract stays backward
compatible.

#### Added

- **Type aliases**: `TMobileSelectPresentation` (`'bottom-sheet' | 'dialog' |
  'popover'`), `TMobileFieldVariant` (`'primary' | 'secondary'`),
  `TMobileButtonFeedback` (`'scale-highlight' | 'scale-ripple' | 'scale' |
  'none'`).
- **`ISelectStyle` / `IComboboxStyle`**: `mobile_select_presentation` â€” how the
  HeroUI Native option list opens (combobox reuses the mobile select renderer).
- **`IButtonStyle`**: `mobile_button_feedback` â€” HeroUI Native press feedback.
- **`ISliderStyle` / `IRangeSliderStyle`**: `mobile_slider_show_value` /
  `mobile_range_slider_show_value` â€” toggle the HeroUI Native `Slider.Output`
  value bubble.
- **`ITextInputStyle` / `ITextareaStyle` / `ICheckboxStyle`**:
  `mobile_input_variant` / `mobile_textarea_variant` / `mobile_checkbox_variant`
  â€” HeroUI Native primary/secondary field variant.
- **Mobile adapter contract**: `IMobileSelectProps.presentation`,
  `IMobileButtonProps.feedbackVariant`, `IMobileInputProps.variant`,
  `IMobileTextareaProps.variant`, `IMobileCheckboxProps.variant`.

### v1.14.17

Mobile adapter contract additions for the form capability pass (so the mobile
`TextInput` / `Textarea` renderers can honour the new `shared_max_length` and
`mobile_*` fields through the adapter seam). All additions are optional.

#### Added

- **`IMobileInputProps`**: `maxLength` (RN `maxLength`, from `shared_max_length`),
  `autoCapitalize` (`'none' | 'sentences' | 'words' | 'characters'`, from
  `mobile_auto_capitalize`), and `'url'` added to the `keyboardType` union.
- **`IMobileTextareaProps`**: `maxLength` + `autoCapitalize` (same mapping).

### v1.14.16

Form / interactive capability pass (backend migration
`Version20260622132034`). All additions are optional, so the contract stays
backward compatible; the one removal (`ISelectStyle.alt`) drops a field that no
renderer read.

#### Added

- **`INumberInputStyle`**: `web_number_input_prefix`,
  `web_number_input_suffix`, `web_number_input_thousand_separator`,
  `web_number_input_allow_negative`, `web_number_input_hide_controls` â€” Mantine
  `NumberInput` currency/unit affixes + formatting/spinner toggles.
- **`IColorInputStyle`**: `web_color_input_with_eye_dropper`,
  `web_color_input_disallow_input`, `web_color_input_with_preview` â€” Mantine
  `ColorInput` picker behaviour toggles.
- **`ITabsStyle`**: `web_tabs_grow`, `web_tabs_justify`,
  `web_tabs_keep_mounted`, `web_tabs_placement` â€” Mantine `Tabs` list layout +
  panel mount behaviour.
- **`ISwitchStyle`**: `web_switch_with_thumb_indicator`,
  `web_switch_thumb_icon` â€” Mantine `Switch` thumb indicator + optional thumb
  icon.
- **`ITextInputStyle` / `ITextareaStyle`**: `shared_max_length` (cross-platform
  max characters) plus mobile keyboard knobs `mobile_keyboard_type`,
  `mobile_auto_capitalize`, and (text-input only) `mobile_secure_entry`.
- **`IProgressRootStyle.shared_radius`** â€” corner radius for the progress track
  (links the existing shared radius field).

#### Removed

- **`ISelectStyle.alt`** â€” unused legacy field; no web or mobile renderer read
  it. Backend migration unlinks it from the `select` style.

### v1.14.15

Style-catalog field additions for the typography / media / interactive pass
(backend migration `Version20260622110041`). All additions are optional, so the
contract stays backward compatible.

#### Changed

- **`IBlockquoteStyle`**: the quote body now uses a dedicated
  `blockquote_content` (markdown-inline) field instead of the generic shared
  `content`, so authors can apply inline bold/italic/links inside a quote without
  affecting the `code` style (which keeps the plain `content` field). Renderers
  must read `blockquote_content`.
- **`IVideoStyle` / `IAudioStyle`** now extend `IStyleWithSpacing` (they expose
  the standard spacing block like the other media styles).

#### Added

- **`IImageStyle.fallback_src`** â€” image shown when the main source fails to load
  (maps to Mantine `Image.fallbackSrc`).
- **`IFigureStyle.img_src` + `IFigureStyle.alt`** â€” optional built-in image so a
  figure can render without a child image section (renderer only; never
  auto-creates a section).
- **`ILinkStyle.shared_color`, `web_link_underline` (`'always' | 'hover' |
  'never'`), `web_left_icon`, `web_right_icon`** â€” link colour, Mantine `Anchor`
  underline behaviour, and optional leading/trailing icons.
- **`IActionIconStyle.aria_label`** â€” accessible name for the icon-only control.
- **`ISpoilerStyle.shared_color`** â€” colour of the show/hide control.
- **`IVideoStyle`**: `video_src`, `poster_src`, `has_controls`, `media_loop`,
  `media_autoplay`, `media_muted` playback fields (`'0' | '1'` toggles).
- **`IAudioStyle`**: `alt`, `has_controls`, `media_loop`, `media_autoplay`.
- New `TMantineAnchorUnderline` union exported from the interactive style types.

### v1.14.14

Cross-platform **inline rich-text** keystone. CMS authors can apply lightweight
inline formatting (Ctrl+B bold, Ctrl+I italic, Ctrl+U underline, links) to
`markdown-inline` content fields. Web could already render that HTML subset, but
React Native `<Text>` cannot render HTML, so mobile (and several web leaf slots)
used to strip it and the formatting was lost. This adds the canonical parser that
turns the safe subset into a flat list of formatted runs each platform can render
natively (web â†’ `<strong>/<em>/<u>/<a>`, mobile â†’ nested `<Text>`).

#### Added (`content`)

- **`parseInlineRich(value)`** â†’ `IInlineNode[]`: parses the safe inline subset
  (`<strong>`/`<b>`, `<em>`/`<i>`, `<u>`, `<a href>`) into `{ text, bold?,
  italic?, underline?, href? }` runs. Block tags (`<p>`, `<div>`, headings,
  lists, `<blockquote>`) and `<br>` collapse to a single space (an inline text
  slot cannot lay out blocks); unknown tags are dropped but their text kept;
  HTML entities are decoded; adjacent same-format runs are merged.
- **`hasInlineFormatting(value)`** â†’ `boolean`: cheap check for whether a string
  carries any supported inline tag (lets renderers fast-path plain strings).
- **`stripHtmlToText(value)`**: the canonical plain-text strip (web `stripHtmlTags`
  / mobile `sanitizeContent` mirror this) â€” drop tags, decode entities, collapse
  whitespace, block tags â†’ spaces.
- **JSON-aware (hard):** any value that parses as JSON is returned untouched, so
  structured content payloads are never mangled.
- New `IInlineNode` type and `./content` re-export from the package root.

Consumers (frontend web + mobile) currently use behaviour-identical local copies
of the parser/strip (mirroring the existing `stripHtmlToText` pattern); folding
them onto this shared export is a follow-up.

### v1.14.13

`css_mobile` Tailwind-class lockstep fix. The web CMS class dropdown
(`generate-css-classes.js`) offers the **standard Tailwind numeric color scale**
(`bg-blue-500`, `text-gray-800`, `border-red-500`, â€¦), but Tailwind v4's default
palette is authored in `oklch()`, which React Native cannot parse â€” so the mobile
allow-list only ever accepted the hex-backed Mantine scale (`bg-blue-6`) and
silently dropped every dropdown color class on mobile. Authors saw colored
backgrounds on web and nothing on mobile.

#### Fixed (`cms-classes`)

- **Standard Tailwind color scale â†’ Mantine hex scale remap** in
  `src/cms-classes/remap.ts`: `bg-/text-/border-{name}-{50..950}` is now rewritten
  onto the RN-safe Mantine scale (`â€¦-{0..9}`) instead of being dropped. Tailwind-only
  names (`slate`, `purple`, `sky`, `emerald`, `amber`, â€¦) alias to their nearest
  Mantine palette. This is a deliberate, documented webâ†’mobile remap (shade is the
  closest visual match).
- **`text-white` / `text-black`** are now allow-listed (plain colors, RN-safe).
- The web dropdown's interactive-state classes (`hover:*`, `focus:ring-*`,
  `focus:outline-none`) are remapped to drop cleanly on mobile instead of warning.

Patch bump (additive remap/allow-list; no contract change).

### v1.14.12

Layout cross-platform pass â€” the 13 layout styles (`container`, `box`, `flex`,
`group`, `stack`, `simple-grid`, `grid`, `grid-column`, `space`, `divider`,
`paper`, `center`, `scroll-area`) are now configurable on mobile, not just web.
The portable sizing/behaviour props that were trapped under `web_*` were promoted
to `shared_*` so the same field drives the Mantine (web) and the React-Native
(mobile) renderer through the semantic mapper. Pairs with backend migration
`Version20260622063129`. Patch bump (pre-1.0; style contracts are renamed/additive
but not guaranteed backward compatible).

#### Changed (style contracts in `types/styles/layout.ts`)

- **width/height are cross-platform**: `web_width`/`web_height` â†’ `shared_width`/
  `shared_height` on `flex`, `group`, `stack`, `grid`, `grid-column`, `simple-grid`,
  `center`, and (height only) `scroll-area`, typed `TSharedDimension`.
- **`grid`/`simple-grid` columns**: `web_cols` â†’ `shared_cols` (`TSharedCols`);
  `simple-grid` gains `shared_gap`, `shared_vertical_spacing`, and the web-only
  responsive overrides `web_cols_sm`/`web_cols_md`/`web_cols_lg`.
- **`grid-column`**: `web_grid_span|offset|order|grow` â†’ `shared_grid_*`; now
  extends `IStyleWithSpacing`.
- **`center`**: `web_miw|mih|maw|mah` â†’ `shared_miw|mih|maw|mah`; now extends
  `IStyleWithSpacing`.
- **`divider`**: `web_divider_variant` â†’ `shared_divider_variant`
  (`TSharedDividerVariant`), `web_divider_label_position` â†’
  `shared_divider_label_position` (`TSharedDividerLabelPosition`); now extends
  `IStyleWithSpacing`.
- **`space`**: `web_space_direction` â†’ `shared_orientation`.
- **`paper`**: `web_border` â†’ `shared_border` (`TSharedBorder`, matches `card`)
  plus a new optional auto-styled `title` content field; `web_px`/`web_py` removed
  (padding is the portable `shared_spacing`).
- **`container`**: `web_px`/`web_py` removed (padding via `shared_spacing`).

#### Added (semantic mapper `theme/semantic.ts`)

- **`parseDimensionToReactNative`** / **`parseDimensionToWeb`**: turn a CMS
  dimension (`"320px"`/`"100%"`/`"auto"`) into an RN-safe value (a `px` suffix
  becomes a unitless number; web keeps the string verbatim).
- **`gridSpanToReactNativeColumn`**: convert a Mantine `Grid.Col` span into the RN
  flex layout (`flexBasis`/`flexGrow`/`flexShrink`) for the emulated mobile grid.
- **`mapDividerVariantToReactNative`**: map `shared_divider_variant` onto an RN
  `borderStyle` (identical vocabulary, validated; defaults to `solid`).

### v1.14.11

Style polish wave (card) â€” remove the redundant web-only card padding control.
`ICardStyle` already extends `IStyleWithSpacing` (`shared_spacing`), whose padding
side renders on web AND mobile, so the separate `web_card_padding` (Mantine
`padding` prop) was a duplicate that confused authors. Patch bump: one optional
field removed from a style contract (pre-1.0, not backward compatible). Pairs with
backend migration `Version20260619205908` (unlinks the field from `card`; it stays
on `validate`) and the web `CardStyle` renderer (fixed `padding="md"` default).

#### Removed

- **`ICardStyle.web_card_padding`**: padding is now the portable `shared_spacing`
  (`pt`/`pb`/`ps`/`pe`) field exclusively. The web renderer keeps a fixed Mantine
  inner padding (`"md"`) as the default + Card.Section image-bleed reference.

### v1.14.10

Style polish wave (mobile) â€” extend the mobile checkbox adapter contract so the
`checkbox` style's `shared_label_position` is honoured on mobile too (it already
worked on web via Mantine `labelPosition`). Patch bump: one additive optional
adapter prop.

#### Added

- **`IMobileCheckboxProps.labelPosition`** (`'left' | 'right'`, optional,
  defaults to `right`): mirrors the cross-platform `shared_label_position` field
  so the mobile `MobileCheckbox` adapter can place the label before or after the
  box, matching the web Mantine `labelPosition`.

### v1.14.9

Style polish wave (card / card-segment / checkbox / chip / code / title) â€” align
the typed contracts with the backend `Version20260619191224` migration and the
coupled web + mobile renderer reads. Patch bump: renamed optional style fields,
additive optional content/visual fields, and a new additive mobile mapper helper.

#### Changed

- **`ICardStyle`:** border is now the cross-platform `shared_border`
  (`TSharedBorder`); the web-only `web_border` was replaced (the global
  `web_border` field stays on indicator/notification/paper/validate). Added the
  optional auto-styled `title` and `img_src` content fields (rendered only when
  non-empty) and the explicit `web_card_padding` (`TMantineCardPadding`).
- **`ICardSegmentStyle`:** added `shared_border` (Mantine `Card.Section`
  `withBorder` / themed divider on mobile) and the web-only
  `web_segment_inherit_padding` (Mantine `inheritPadding`).
- **`ICheckboxStyle`:** `web_checkbox_label_position` â†’
  `shared_label_position` (`TSharedLabelPosition`; honoured on both platforms).
- **`IChipStyle`:** `web_chip_variant` â†’ `shared_chip_variant`
  (`TMantineChipVariant`; cross-platform).
- **`ICodeStyle`:** `web_code_block` â†’ `code_block` (cross-platform
  block-vs-inline) and added `shared_radius` (`TSharedRadius`).
- **`ITitleStyle`:** added `shared_color` (`TMantineColor`); `web_title_order` â†’
  `title_order` (`TMantineTitleOrder`) and `web_title_line_clamp` â†’
  `shared_line_clamp` (`TMantineTitleLineClamp`). `web_title_text_wrap` stays
  web-only.

#### Added

- **`mapChipVariantToHeroUiVariant(variant)`:** maps the chip variant token
  (`filled`/`outline`/`light`) onto the HeroUI Native Chip `variant`
  (`primary` | `secondary` | `tertiary` | `soft`): filled â†’ primary, light â†’
  soft, outline â†’ tertiary.
- **`TSharedBorder`, `TMantineCardPadding`, `TSharedLabelPosition`** helper types.

### v1.14.8

Accordion polish wave (accordion / accordion-item) â€” align the typed contracts
with the backend `Version20260619183601` migration and the coupled web + mobile
renderer reads. Patch bump: a renamed optional style field, one additive optional
content field, and a new additive mobile mapper helper.

#### Changed

- **`IAccordionStyle`:** the variant is now the cross-platform
  `shared_accordion_variant` (`TMantineAccordionVariant`); the web-only
  `web_accordion_variant` was renamed (the backend migrated the field by id, so
  authored values + options are preserved). Web maps it to the Mantine variant;
  mobile maps it through `mapAccordionVariantToHeroUiVariant`.

#### Added

- **`IAccordionItemStyle.description`:** optional translatable subtitle
  (`IContentField<string>`) rendered under the item label on both platforms;
  empty = hidden.
- **`mapAccordionVariantToHeroUiVariant(variant)`:** maps the accordion variant
  token (`default`/`contained`/`filled`/`separated`) onto the HeroUI Native
  Accordion `variant` (`default` | `surface`) â€” boxed Mantine variants collapse
  to `surface`.

### v1.14.7

Mobile button authored-colour parity. Patch bump: one additive optional prop on
the mobile button adapter contract.

#### Added

- **`IMobileButtonProps.accentColor`:** optional resolved hex that overrides the
  HeroUI variant fill so a CMS style can colour the mobile button for
  cross-platform parity with the web Mantine `color` prop (e.g. `login`'s
  `shared_color`). The adapter keeps the variant's readable foreground (white
  label on a filled button); leave undefined to use the variant's themed colour.
  Resolve it through `resolveMantineVariant(...).accent`, never a hard-coded hex.

### v1.14.6

Style polish wave (alert/badge/avatar/button/login) â€” align the typed contracts
with the backend `Version20260619131830` migration. Patch bump: additive/renamed
optional style fields plus a behaviour-preserving mapper lint fix.

#### Changed

- **`IButtonStyle`:** the variant is now the cross-platform `shared_variant`
  (`TMantineVariant`); the button-only `web_variant` was removed (the backend
  migrated existing values onto `shared_variant`).
- **`IBadgeStyle`:** added the cross-platform `shared_variant`
  (`TMantineBadgeVariant`) as the primary control and a `circle` toggle;
  `web_variant` stays as an optional web-only override (e.g. `dot`).
- **`IAvatarStyle`:** renamed the stale `web_avatar_variant` to `web_variant`
  (matches the DB field) and added the `name` field (auto-initials + auto colour).
- **`IAlertStyle`:** renamed `web_with_close_button` to the cross-platform
  `closable` (the DB field is now `common`-scoped so mobile can honour it).
- **`ILoginStyle`:** added the optional translatable `subtitle` and the
  `shared_color` submit-button colour (both now in the live catalog).
- **`semantic.ts`:** removed an unnecessary `as TSemanticColor` assertion
  (`TMantineColor` already collapses to `string`); resolves a pre-existing
  `@typescript-eslint/no-unnecessary-type-assertion` lint error. No behaviour
  change â€” `resolveSharedStyleProps`/`toHeroUiSemanticProps` already read
  `shared_variant`/`shared_color`, so the new badge/button variants flow through
  the existing mapper unchanged.

### v1.14.5

Semantic mapper completion â€” reconcile the shared mapper with the live DB
catalog (style-field audit, "shared semantics disconnected from the database").
Minor bump: additive new exports + the `toHeroUiSemanticProps` /
`resolveSharedStyleProps` resolvers now read the REAL cross-platform appearance
fields instead of the phantom `shared_intent`. Pairs with the coupled mobile
renderer reads (mobile `mobileStyleProps` + the layout/typography/interactive
components switched from phantom `web_*` to the real `shared_*` fields).

#### Added

- **`semantic.ts` â€” Mantine â†’ HeroUI Native maps:** `mapMantineColorToHeroUiColor`,
  `mapMantineColorToHeroUiButtonVariant`, `mapMantineVariantToHeroUiButtonVariant`,
  plus the `TSemanticColor` / `TSemanticVariant` types. These turn the catalog's
  Mantine palette/variant values (stored verbatim in `shared_color` /
  `shared_variant`) into the HeroUI Native button/colour vocabulary.
- **`ISharedStyleProps`:** new optional `color` / `variant` fields (the real
  cross-platform appearance inputs).

#### Changed

- **`resolveSharedStyleProps`:** now reads `shared_color` + `shared_variant`
  (the fields the DB actually has, and the same ones the web renderer reads). The
  legacy `shared_intent` read is kept as a back-compat fallback only â€” it is not
  in the live catalog.
- **`toHeroUiSemanticProps`:** appearance precedence is now `shared_variant` â†’
  `shared_color` â†’ legacy `intent`, mirroring the web renderer. Existing
  intent-only callers are unaffected (intent stays the final fallback).

#### Notes

- The web frontend does not consume this mapper (it reads `shared_*` straight
  into Mantine), so this change is mobile-facing only; web behaviour is unchanged.
- Fixes the latent bug where CMS-authored `shared_color` / `shared_variant` were
  silently dropped on mobile because the mapper only looked for `shared_intent`.

### v1.14.4

Style-field cleanup slice 9 â€” spacing consolidation (RF-15). Pairs with backend
migration `Version20260619100642` and the coupled web + mobile renderer reads.
Patch bump: the legacy margin-only `web_spacing_margin` is merged into the
portable box-model `shared_spacing`, so spacing is one cross-platform field.

#### Changed

- **`IStyleWithSpacing`:** dropped `web_spacing_margin`. Every spacing-capable
  style now uses the single portable `shared_spacing` box-model field (margin +
  padding), mapped to both platforms. The backend migration repoints the 39
  margin-only style links + their authored section values onto `shared_spacing`
  and drops the `web_spacing_margin` field and its `spacing-margin` field type.

#### Notes

- Both fields stored the **same** box-model JSON (`{"mt":"md",â€¦}`) and were
  mutually exclusive at the style level, so this is a value-preserving merge, not
  a format conversion.
- Web `BasicStyle` drops its `?? web_spacing_margin` fallback (now always
  `shared_spacing`). Mobile `buildSectionClasses` now reads `shared_spacing`
  first (it previously read a non-existent field name and the margin-only one,
  giving the 37 `shared_spacing` styles no mobile spacing â€” now fixed); the
  legacy `web_spacing_margin` is kept only as a transitional read-fallback.

### v1.14.3

Style-field cleanup slice 7 â€” form/validate button knobs (RF-21).
Pairs with backend migration `Version20260619100044` and the coupled web + mobile
renderer reads. Patch bump: `web_*` â†’ `shared_*` rename of the portable button
knobs on the custom composite form styles, so the mobile custom form renders the
same authored config as the web Mantine form.

#### Changed

- **`IFormStyle` (`form-log` / `form-record`):** `buttons_size` /
  `buttons_radius` / `buttons_variant` / `buttons_position` / `btn_save_color` /
  `btn_cancel_color` â†’ the `shared_*` equivalents, and the previously-missing
  `shared_buttons_order` is added. (The catalog field is `web_buttons_*`; the web
  `FormStyle` had been reading the un-prefixed names, which matched neither the
  catalog nor the type â€” so its button styling silently fell back to defaults.
  This rename fixes that latent bug and unblocks mobile.)
- **`IFormRecordStyle`:** `btn_update_color` â†’ `shared_btn_update_color`.
- **`IValidateStyle`:** `web_buttons_size` / `web_buttons_radius` /
  `web_buttons_variant` / `web_buttons_position` / `web_buttons_order` /
  `web_btn_save_color` / `web_btn_cancel_color` â†’ the `shared_*` equivalents
  (the web `ValidateStyle` already read the `web_` names correctly; both
  renderers now agree on `shared_*`).

#### Notes

- Pure web cosmetics stay `web_`: `web_card_padding`, `web_card_shadow`,
  `web_border` on `validate` (RF-16 â€” no clean React Native peer).
- The mobile `FormUserInput` now builds its action row from these knobs
  (`shared_btn_save_color` / `shared_btn_cancel_color`, `shared_buttons_order` /
  `_position` / `_size` / `_radius` / `_variant`), themed inline.

### v1.14.2

Style-field cleanup slice 6 â€” mobile configurability (RF-17, RF-18, RF-19).
Pairs with backend migration `Version20260619095732` and the coupled web + mobile
renderer reads. Patch bump: behaviour/sizing knobs promoted from the web-only
`web_*` prefix to the semantic `shared_*` prefix so the mobile renderer can read
the same authored value.

#### Changed

- **`ISelectStyle` (RF-17):** the stale, DB-absent `live_search` / `allow_clear`
  are replaced by the portable `shared_searchable` / `shared_clearable`. The web
  `SelectStyle` now reads them (previously hard-coded: searchable on, clearable
  when not required â€” preserved as defaults). Mobile maps them to its
  search-field / clear affordance where the select adapter supports it.
- **`ITextareaStyle` (RF-18):** `web_textarea_autosize` â†’ `shared_autosize`,
  `web_textarea_min_rows` â†’ `shared_min_rows`, `web_textarea_max_rows` â†’
  `shared_max_rows`. Row sizing is portable (mobile maps to `numberOfLines` /
  auto-grow). `web_textarea_resize` / `web_textarea_variant` stay web-only (RF-16
  â€” no clean RN peer). The redundant `web_textarea_rows` is also renamed to
  `shared_rows` in the catalog (read by no renderer; Mantine uses min/max rows).
- **`IAccordionStyle` (RF-19):** `web_accordion_multiple` â†’ `shared_multiple`
  (selection mode â€” single vs multiple open). Both the web `AccordionStyle` and
  the mobile `Accordion` already read it; only the name changes.
  `web_accordion_variant` stays web-only (Mantine-specific visual, RF-16).

#### Notes

- **RF-20** (`button` / `link` `open_in_new_tab`) needed no change â€” the field is
  already unprefixed/common and both renderers already read it (web opens a new
  tab; mobile `Link`/`Button` open via `Linking`/in-app navigation).

### v1.14.1

Style-field cleanup slice 5 â€” DBâ†”type reconciliation tail (RF-12, RF-22, RF-23).
Pairs with backend migration `Version20260619095112` and the coupled web + mobile
renderer reads. Patch bump: type-only changes (stale-field drops + one canonical
rename); no runtime/registry code reads these by name.

#### Changed

- **`IValidateStyle.cancel_url` â†’ `btn_cancel_url` (RF-12).** The cancel-button
  target page is one concept across the form family: the DB, `form-log`/
  `form-record`, `FormStyle` (web), and the mobile `FormUserInput` all use
  `btn_cancel_url`. Only `validate` (type + web renderer) used the divergent
  `cancel_url`, so the cancel button never resolved a URL. Renamed to the
  canonical name; the web `ValidateStyle` now reads `btn_cancel_url` (the DB
  already has the field, so no migration is needed for this).

#### Removed

- **`IProfileStyle`: dropped `alert_fail`, `alert_del_fail`, `alert_del_success`,
  `alert_success` (RF-22).** Runtime evidence: no web or mobile renderer reads
  these on `profile` (it uses the per-section `profile_*_success` /
  `profile_*_error_general` copy instead). They were stale type fields and never
  existed in the catalog.
- **`IValidateStyle`: dropped `label_login`, `success`, `page_keyword`,
  `value_name` (RF-12).** Not present in the catalog and read by no renderer
  (`validate` is a web-only activation surface; the web renderer reads
  `success_title`, not `success`). `page_keyword` / `value_name` were never
  catalog fields here.

#### Notes

- `two-factor-auth` heading is unified on `title` (DB seeded it in slice 4; the
  mobile `TwoFactorAuth` now reads `title` instead of the divergent
  `label_title`). The unused DB `label` link on `two-factor-auth` is dropped by
  the backend migration.
- `validate.label_timezone` exists in the catalog but no renderer reads it yet
  (first-login timezone selection is a documented gap); it is intentionally NOT
  added to the type until a renderer consumes it.

### v1.14.0

Style-field cleanup slice 3 â€” semantic variant promotion (RF-14) plus the
translatable `web_*` un-prefix sweep (RF-35). Pairs with backend migration
`Version20260619093723` and the coupled web + mobile renderer reads. These are
pure field renames; no mapper/registry/runtime code reads them by name, so the
type surface is the only change here (pre-stable: shipped as a minor).

#### Changed

- **`web_button_variant` â†’ `shared_variant` (RF-14).** The error/surface styles
  (`missing`, `no-access`, `not-found`) carry a button variant that is a semantic
  token both platforms should honour, so it loses the `web_` prefix and its
  backend scope flips from `web` to `shared` (scope is derived from the name
  prefix). Renamed on `IMissingStyle`, `INoAccessStyle`, `INotFoundStyle` in
  `error`.
- **Translatable `web_*` content fields lose the `web_` prefix (RF-35).** Every
  `display = 1` field is already grouped as `content` by the backend regardless
  of prefix (so it was always shipped to both platforms) â€” the `web_` prefix was
  a naming lie. Un-prefixed across `forms`, `typography`, `layout`, and
  `composite`:
  - `web_radio_options` â†’ `radio_options`,
    `web_combobox_options` â†’ `combobox_options`,
    `web_segmented_control_data` â†’ `segmented_control_data`,
    `web_slider_marks_values` â†’ `slider_marks_values`,
    `web_range_slider_marks_values` â†’ `range_slider_marks_values`
  - `web_switch_on_label` â†’ `switch_on_label`,
    `web_switch_off_label` â†’ `switch_off_label`
  - `web_spoiler_show_label` â†’ `spoiler_show_label`,
    `web_spoiler_hide_label` â†’ `spoiler_hide_label`
  - `web_color_picker_saturation_label` â†’ `color_picker_saturation_label`,
    `web_color_picker_hue_label` â†’ `color_picker_hue_label`,
    `web_color_picker_alpha_label` â†’ `color_picker_alpha_label`
  - `web_datepicker_placeholder` â†’ `datepicker_placeholder`,
    `web_rich_text_editor_placeholder` â†’ `rich_text_editor_placeholder`
  - `web_tooltip_label` â†’ `tooltip_label`,
    `web_highlight_highlight` â†’ `highlight_highlight`,
    `web_divider_label` â†’ `divider_label`,
    `web_list_item_content` â†’ `list_item_content`
  - The web-only *presentation* twins keep their prefix (e.g.
    `web_divider_label_position`, `web_radio_card`, `web_color_format`).

### v1.13.0

Style-field cleanup slice 2 â€” semantic colour promotion (RF-13) plus two
field-name fixes (RF-36, RF-37). Pairs with backend migration
`Version20260619092612` and the coupled web + mobile renderer reads. No
mapper/registry/runtime code reads these fields by name (the
`resolveMantineVariant(variant, color)` resolver is value-based), so the type
surface is the only change here (pre-stable: shipped as a minor).

#### Changed

- **`web_color` â†’ `shared_color` (RF-13).** Colour is a semantic token both
  platforms use â€” an author setting a login / alert / button colour must have it
  apply on mobile too â€” so it loses the `web_` prefix and its backend scope flips
  from `web` to `shared` (scope is derived from the name prefix). Renamed on
  every interface that carried it across `forms`, `interactive`, `typography`,
  `layout`, `composite`, and `error`. The web-only colour-widget config fields
  (`web_color_format`, `web_color_input_*`, `web_color_picker_*`) are
  intentionally left `web_` â€” they configure the colour-picker UI, not a
  semantic colour.
- **`web_checkbox_labelPosition` â†’ `web_checkbox_label_position` (RF-37).** The
  catalog field name now follows the `snake_case` field-naming rule.

#### Removed

- **`web_image_src` / `web_image_alt` removed from `IImageStyle` family
  context (RF-36).** They duplicated the `img_src` / `alt` content fields the
  renderers already read; the catalog drops the duplicates. (They were already
  absent from the shared types; this entry records the coupled catalog removal.)

### v1.12.0

Style-field cleanup slice 1 â€” the type surface now matches backend migration
`Version20260619090609`. No mapper/registry/runtime code consumed any of these
fields, so this is a type-only change (pre-stable: shipped as a minor).

#### Removed

- **`use_web_style` removed from every style interface (RF-01).** The
  Mantine/raw toggle is retired â€” the web renderer always renders Mantine. The
  optional `use_web_style` field is dropped from all 59 style interfaces across
  `forms`, `interactive`, `composite`, `layout`, `typography`, `media`, and
  `unknown`.
- **`is_log` removed from `IFormStyle` (RF-04/05).** Record vs log is decided by
  the style (`form-record` / `form-log`), never a content field â€” separate form
  styles already encode it.
- **Stale auth fields removed:** `type` from `ILoginStyle` and
  `IResetPasswordStyle` (RF-02; never existed in the DB) and the legacy
  email-send leftovers `subject_user` + `is_html` from `IResetPasswordStyle`
  (RF-06; reset email now goes through the mail templates).
- **`close_button_label` removed from `IAlertStyle`** (stale; not in the DB).

#### Changed

- **`IAlertStyle.web_alert_title` â†’ `alert_title` (RF-10).** The alert heading is
  translatable content shared by web and mobile, so it loses the `web_` prefix.

### v1.11.0

#### Added

- **Mobile UI adapter contract is now a single public source
  (`IMobileUiAdapters` + the `IMobile*Props` capability interfaces).** Mobile
  rendering plan sections 8.3 / 9: both mobile tiers (the public app's
  open-source adapters and the private `@tpfwb/mobile_pro_ui` overrides) now
  consume one contract from `@tpfwb/shared` instead of each repo keeping a
  hand-synced copy. The module is type-only (it imports `react` types and the
  shared semantic scales `THeroUiSize`/`THeroUiButtonVariant`; it pulls in no
  React Native runtime dependency), which is why it lives here rather than in a
  separate contract package. The milestone-one capability set is
  `MobileButton`, `MobileText`, `MobileContainer`, `MobileCard`, `MobileInput`,
  `MobileTextarea`, `MobileSwitch`, `MobileCheckbox`, `MobileSelect`, and
  `MobileModal`. Covered by a contract test (`src/types/__tests__`) that locks
  the exact set; consumers enforce the shape at compile time
  (`ossAdapters`/`proAdapters: IMobileUiAdapters`).

### v1.10.0

#### Changed

- **Style catalog reconciled to the established 90-style backend catalog
  (mobile rendering plan, milestone one).** The experimental registry/union had
  drifted to 98 entries: it included 16 speculative styles and omitted 8
  established ones. Removed the 16 speculative styles (`dialog`, `popover`,
  `menu`, `menu-item`, `bottom-sheet`, `skeleton`, `skeleton-group`, `spinner`,
  `toast`, `tag-group`, `tag`, `input-group`, `input-otp`, `search-field`,
  `fab-button`, `biometric-login-button`) from `BASE_STYLE_REGISTRY`, the
  `TStyle` union, and the type files (deleted the `catalog.ts` type file).
  Added the 8 established styles that were missing from the registry/union:
  `no-access`, `missing`, `not-found`, `version`, `ref-container`,
  `data-container`, `show-user-input`, `timeline-item`. The applications may
  still use dialogs/menus/etc. internally â€” they are simply not author-selectable
  CMS styles.
- **Field naming taxonomy aligned with the backend re-prefix migration.** The
  11 portable visual-semantic fields are now `shared_*` (was the experimental
  `web_*`): `shared_align`, `shared_justify`, `shared_gap`, `shared_direction`,
  `shared_wrap`, `shared_orientation`, `shared_full_width`, `shared_size`,
  `shared_radius`, `shared_text_align`, and `shared_spacing` (was
  `web_spacing_margin_padding`). Genuinely web-specific fields keep `web_*`; the
  margin-only `web_spacing_margin` stays `web_` (not consolidated). This matches
  backend migration `Version20260618143216`.
- Documented that the registry `platforms`/`TStylePlatform` value mirrors the
  backend `renderTarget` (`styleRenderTargets` lookup); page render target is
  the existing `pageAccessTypes` value, never a duplicate page-platform field.
- **Semantic mapper reworked to a non-clamping common scale (plan Â§6.2/Â§8.2).**
  `shared_size` is now `sm | md | lg` and `shared_radius` is `none | sm | md |
  lg | full` â€” the true cross-platform common denominator (HeroUI Native has no
  `xs`/`xl`). New `TSharedSize`/`TSharedRadius` types
  (`src/types/mantine/common.ts`) back the `shared_size`/`shared_radius` catalog
  fields across `layout`, `composite`, `interactive`, `forms`, and `error`.
  `src/theme/semantic.ts` no longer clamps unsupported sizes (out-of-domain
  values are ignored, not silently coerced) and exposes the plan's pure
  functions `resolveSharedStyleProps`, `toMantineSemanticProps`,
  `toHeroUiSemanticProps`, and `toReactNativeSemanticStyle(props, theme)`; the
  earlier `resolveSharedStyleForWeb` / `resolveSharedStyleForMobile` names remain
  as deprecated aliases. The backend enforces the same narrowed domain (migration
  `Version20260618195450`).

#### Notes / follow-ups

- Consumer dependency-range updates and `release-manifest.json` compatibility
  floors land with the coordinated cross-repo release (plan section 16 / Phase 6)
  as the frontend and mobile consumers adopt `@tpfwb/shared@1.10.0`.

### v1.8.0

#### Changed

- **BREAKING (shipped as a minor by request): CMS style names are now
  kebab-case.** The `style_name` discriminator on the core style contracts was
  renamed from camelCase to kebab-case so the cross-repo style catalog uses one
  casing everywhere (backend `styles` seeds/DB, this package, the frontend
  `BasicStyle` dispatcher, and the mobile renderers). Renamed: `resetPassword` â†’
  `reset-password`, `twoFactorAuth` â†’ `two-factor-auth`, `noAccess` â†’
  `no-access`, `notFound` â†’ `not-found`, `entryList` â†’ `entry-list`,
  `entryRecord` â†’ `entry-record`, `entryRecordDelete` â†’ `entry-record-delete`,
  `showUserInput` â†’ `show-user-input`. The TypeScript interface names
  (`IResetPasswordStyle`, `IEntryListStyle`, â€¦) are unchanged â€” only the
  `style_name` string literal moved.
- Because this is a breaking contract change released as a **minor** (1.8.0),
  consumers on a `^1.7.x` range pick it up on their next install. It must land in
  lockstep: the backend renames the matching `styles.name` rows (sections
  reference styles by FK id, so it is a metadata rename, not a content
  migration), and the frontend/mobile update their local style-name unions +
  dispatcher keys in the same release.
- `AGENTS.md` now mandates kebab-case style names; the previous "preserve legacy
  camelCase names" guidance was reversed.

### v1.7.2

#### Added

- `InstanceManifest` now models the optional `backupSchedule`
  (`BackupSchedulePolicy` + `BackupRetentionPolicy`) and `envOverrides` fields,
  mirroring the manager's authoritative manifest contract
  (`tpfwb-manager/packages/schemas/src/types.ts`). Both are optional â€” additive and
  backward compatible. This restores the cross-repo `distribution.test.ts`
  parity check, which was red against the manager's `instance-manifest.json`
  example fixture.

#### Changed

- **Lint is now a blocking CI gate.** `npm run lint -- --max-warnings=0` runs on
  every PR/push to `main` (`plugin-sdk-check.yml`) and before npm publish
  (`publish.yml` now runs headers â†’ lint â†’ typecheck â†’ build â†’ test before
  `npm publish`). The strict, type-aware ESLint flat config already existed but
  was not enforced by any workflow; no lint rules were changed and no runtime
  behavior changed.

### v1.7.1

#### Changed

- Documented the `frontend_compatibility` preflight check code in the
  system-maintenance contract (`types/api/system.ts`). The frontend-only update
  preflight (`IFrontendUpdatePreflight`) now carries the standardized
  `ICompatibilityError` fields under a `frontend_compatibility` check when the
  running core forbids the target frontend, or the target frontend needs a
  different core â€” the bidirectional frontend â‡„ core rule the TPF Workbench Manager
  enforces, now mirrored by the CMS so its verdict matches the manager's instead
  of always reporting "OK". No shape change: `IUpdatePreflightCheck` already
  carries `code` plus the compatibility fields, so this is a documentation /
  contract-clarification release (additive, backward compatible).

### v1.7.0

#### Added

- Error-page style contracts in a new `styles/error.ts` (re-exported from the
  package root): `INoAccessStyle` (the 403 `no-access` / `no-access-guest`
  pages), `INotFoundStyle` (the 404 page) and `IMissingStyle`. Each carries the
  shared `title` / `message` / `button_label` (plus `login_label` /
  `show_login` for the access-denied variants) copy fields and the
  `mantine_color` / `mantine_radius` / `mantine_shadow` /
  `mantine_button_variant` / `show_icon` presentation fields that the new
  styled system error pages render.
- `IShowUserInputStyle` + `IShowUserInputEntry` (`styles/forms.ts`): the
  contract for the new **showUserInput** style, which renders a form's
  collected entries as a table. It covers the data-table feature flags
  (`dt_sortable` / `dt_searching` / `dt_paginate` / `dt_info` /
  `dt_default_order_column` / `dt_default_order_dir`), `csv_export`,
  `delete_entry` with translatable `delete_modal_title` / `delete_modal_body`,
  column remapping via `fields_map`, `own_entries_only` / `show_timestamp`, the
  full `mantine_table_*` styling set, and the `entries` array â€” where each row
  exposes `record_id`, `id_users` and the per-row `_can_delete` flag the
  renderer uses to show a trash icon only for rows the current user may delete.

### v1.6.1

#### Added

- Frontend-only update contracts (the frontend ships independently of the core,
  so an instance on the newest core can still move to a newer compatible
  frontend): the `SYSTEM_ENDPOINTS.UPDATE_FRONTEND_RELEASES` /
  `UPDATE_FRONTEND_PREFLIGHT` / `UPDATE_FRONTEND_REQUEST` path constants, the
  `TUpdateKind = 'core' | 'frontend'` discriminator, `IFrontendUpdateRequest`
  (`target_version` + `preflight_id` â€” no `accepted_migration_risk`, a frontend
  swap is stateless), `IFrontendUpdateRequestResponse` (carries
  `kind: 'frontend'` + `target_frontend_version`), and the
  `IFrontendUpdateReleases(Response)` / `IFrontendUpdatePreflight(Response)`
  aliases (the frontend reuses the core releases/preflight shapes).

#### Changed

- `IUpdateStatus` gains two **required** fields: `kind` (`TUpdateKind`) and
  `target_frontend_version` (`string | null`), so the status UI can label a
  frontend-only operation correctly. Additive but required in the response (the
  backend schema `responses/admin/update_status.json` requires both); consumers'
  fixtures/mocks must add them (`kind: 'core'`, `target_frontend_version: null`
  for a core/idle status).

### v1.6.0

#### Added

- `IUpdateStatus.manager` (`IUpdateStatusManager`): manager-loop visibility on
  the update status â€” `configured` (instance has a manager token),
  `last_seen_at` (last authenticated manager poll, null = never), and
  `requested_stale` (the latest operation sat in `requested` too long without
  the manager claiming it). Additive but **required** in the response â€” the
  backend schema `responses/admin/update_status.json` requires it; consumers'
  fixtures/mocks must add the block.

### [Unreleased]

### [1.5.0]

#### Added

- `ISystemVersion.deployment` (`TSystemDeployment = 'docker' | 'source'`): the
  backend now reports how it is deployed so the admin maintenance UI can
  distinguish a managed Docker-image install from a source/dev checkout.
  Additive but **required** in the response â€” consumers' fixtures/mocks must
  add the field (the backend schema `responses/admin/system_version.json`
  requires it).
- Update-picker contracts for `GET /admin/system/update/releases`:
  `IUpdateRelease`, `IUpdateReleases`, `IUpdateReleasesResponse`, and the
  `SYSTEM_ENDPOINTS.UPDATE_RELEASES` path constant. The endpoint lists
  registry-published core versions (newest first) and fails soft to
  `available: false` when the registry is unreachable.
- `check-schema-parity.mjs` now also guards
  `responses/admin/update_releases.json` against `IUpdateReleases`.

### [1.4.0]

#### Added

- `TUpdateOperationStatus` gains the `idle` member: the honest state the backend
  returns for an instance that has never run an update (instead of a misleading
  `succeeded`/100%). Additive contract change â€” exhaustive consumers (e.g. a
  `Record<TUpdateOperationStatus, â€¦>`) must add an `idle` branch. Ship as the
  next minor (`1.5.0`); the frontend mirror in
  `tpfwb-frontend/src/types/responses/admin/system.types.ts` already
  tracks it.

- Instance-scoped **system maintenance / update** contracts under
  `src/types/api/system.ts` for the TPF Workbench Manager (`tpfwb-manager`) â†” CMS â†”
  admin-UI flow (TPF Workbench Manager / Docker Distribution MVP): `ISystemVersion`
  / `ISystemVersionResponse`, `IUpdatePreflight` / `IUpdatePreflightResponse`,
  `IUpdateRequest`, `IUpdateStatus` / `IUpdateStatusResponse`,
  `IUpdateRequestResponse`, plus the `SYSTEM_ENDPOINTS` path constants and the
  supporting unions (`TUpdatePreflightStatus`, `TUpdateOperationStatus`, â€¦).
- Hard cross-repo invariant encoded in the types and a regression test:
  `IUpdateRequest` has **no** `instance_id` â€” the browser never targets another
  instance; the backend derives and verifies the instance identity server-side.
- `check-schema-parity.mjs` now also guards the three new admin response schemas
  (`responses/admin/system_version.json`, `update_preflight.json`,
  `update_status.json`) and the `requests/admin/update_request.json` request
  schema against the shared TS mirrors.
- `ICompatibilityError` in `src/types/api/system.ts` â€” the standardized
  compatibility-error shape (`component`, `component_id`, `current_version`,
  `target_version`, `required_range`, `blocking`, `message`) shared verbatim by
  the backend `CompatibilityError`, the TPF Workbench Manager resolver, and the
  frontend Available/preflight UI, with a parity test
  (`compatibility-error-parity.test.ts`).

#### Changed

- **Unified registry types** (`src/plugin-sdk/registry.ts`). `IPluginRegistry`
  now mirrors the unified `registry.json`: required `schemaVersion`,
  `requiresManager`, `baseUrl`, and the five release-ref arrays `core` /
  `frontend` / `scheduler` / `worker` / `plugins`. New `IRegistryReleaseRef`
  (`{id, version, channel, releaseUrl, blocked?}`) and `IPluginRelease` (the
  standalone signed plugin release document: `compatibility.{core,pluginApi}`,
  `artifacts.{manifestUrl,archiveUrl,sha256}`, Ed25519 `security`). The legacy
  single-version inline `IPluginRegistryEntry` / `IPluginRegistryVersionEntry`
  were removed (no consumer; replaced by the multi-version release-ref model).
  Mirrors the backend `plugin-registry.schema.json` +
  `config/schemas/registry/plugin-release.schema.json`.

### [1.3.2]

#### Changed

- Maintenance release: cut a clean published version for consumers to pin.
  Supersedes the `1.3.1` test publish; no functional or API changes since
  `1.3.0`.

### [1.3.0]

#### Added

- `ENDPOINTS.AUTH.FORGOT_PASSWORD` (`/cms-api/v1/auth/forgot-password`) and
  `ENDPOINTS.AUTH.RESET_PASSWORD` (`/cms-api/v1/auth/reset-password`) so the
  password-recovery flow is part of the shared API contract (issue #31). The
  web frontend and the mobile app now build these requests from shared
  constants instead of local/ad-hoc paths.
- Request DTOs `IForgotPasswordRequest` and `IResetPasswordRequest`, and
  response types `IForgotPasswordResponse` / `IResetPasswordResponse`,
  mirroring the backend `requests/auth/forgot_password.json` and
  `reset_password.json` schemas. `scripts/check-schema-parity.mjs` now covers
  these request schemas.

### [1.2.5]

#### Changed

- `IResetPasswordStyle` now models the full two-step reset flow instead of
  just the "request a recovery mail" screen. Added optional CMS fields for
  the set-password mode: `reset_title`, `reset_label_pw`,
  `reset_pw_placeholder`, `reset_label_pw_confirm`,
  `reset_pw_confirm_placeholder`, `reset_label_submit`,
  `reset_success_title`, `reset_alert_success`, `reset_redirect_text`,
  `reset_error_invalid_token`, `reset_error_pw_short`, and
  `reset_error_pw_mismatch`.
- Removed the stale legacy `text_md` and `email_user` fields from
  `IResetPasswordStyle` so the shared contract matches the backend
  `resetPassword` style schema.

### [1.2.4] - 2026-06-05

#### Added

- Communication preferences support in profile section. `IUserData` gains
  `receives_notifications` and `receives_emails` boolean fields.
- New CMS endpoint `UPDATE_COMMUNICATION_PREFERENCES` for updating user
  communication preferences.
- Communication preferences CMS label fields on `IProfileStyle`: 
  `profile_communication_preferences_title`,
  `profile_communication_preferences_description`,
  `profile_receive_notifications_label`,
  `profile_receive_notifications_description`,
  `profile_receive_emails_label`,
  `profile_receive_emails_description`,
  `profile_communication_preferences_button`,
  `profile_communication_preferences_success`, and
  `profile_communication_preferences_error_general`.
- New permission `ADMIN_SCHEDULED_JOB_MANAGE` for scheduled job management.

### [1.2.3] - 2026-06-04

#### Added

- Registration-lifecycle CMS label fields on the auth styles so the
  previously hardcoded frontend UI text becomes admin-managed. All are
  optional `IContentField<string>` (additive, no consumer break):
  `IRegisterStyle` gains `label_code`, `code_placeholder`,
  `label_go_home`, `label_go_to_login`; `ILoginStyle` gains
  `label_register`; `IValidateStyle` gains the activation status text
  `loading_title`, `loading_text`, `error_title`, `error_heading`,
  `error_text`, `success_title`, and `redirect_text` (use `{seconds}`
  as the countdown placeholder). Defaults + en-GB/de-CH translations are
  seeded backend-side by `Version20260604111011`.
- Blocking Vitest coverage gate (ecosystem testing strategy, Slice 10).
  Added `@vitest/coverage-istanbul`, a `vitest.config.ts` with a coverage
  threshold (>= 60% lines/functions/statements/branches) scoped to the
  framework-free runtime-helper bundle (interpolation, condition,
  asset-URL, CMS-class classifier, page transform), and a `test:coverage`
  script. `shared-tests.yml` now runs `npm run test:coverage`, so a
  coverage regression on those shared contracts fails CI (currently ~97%
  lines). Implements canonical Testing Rule 20 (warning -> blocking). The
  istanbul provider is used instead of v8 because v8 double-counts files on
  Windows (phantom 0% entries) and would fail the gate locally.
- New public subpath export `@tpfwb/shared/testing` â€” the plugin
  certification kit (`CERTIFICATION_KIT_VERSION` `1.0.0`).
  `definePluginCertification(config).run(manifest)` now performs the real
  **static manifest certification** and returns a typed
  `IPluginCertificationReport`: ordered checks `manifest-valid`,
  `capabilities-vs-trust-level`, `compatibility-shape`,
  `lookup-ownership`, `db-naming` (also exported individually as
  `checkManifestValid`, `checkCapabilitiesVsTrustLevel`,
  `checkCompatibilityShape`, `checkLookupOwnership`, `checkDbNaming`, and
  `runCertificationChecks`). Built on the existing plugin SDK
  (`IPluginManifest` + semver helpers) so manifest typing/range parsing is
  not re-implemented. Runtime install/lifecycle remains the backend host
  certification's responsibility â€” the kit gates the manifest before
  publishing; the host gates the actual install. Also ships the
  fully-working in-memory `mockMercureHub` (Mercure recorder, no polling)
  and `seedFromLockFile`.
- `IPluginManifestDataAccess` now mirrors the manifest schema's
  `ownedTables` and `ownedDataTablePrefix` fields (previously only
  `read`/`write`/`delete` were typed), so the `db-naming` certification
  check is fully typed against the real manifest.
- Vitest unit tests for the runtime helpers (`replaceCalcedValues`,
  `evaluateCondition`/`buildConditionContext`, `resolveAssetUrl`/
  `resolveAssetSources`, `classifyClass`/`classifyClassString`,
  `transformPageData`/`transformPagesData`) and the testing kit.

#### Changed

- `scripts/check-schema-parity.mjs` now also checks API response
  contracts (`config/schemas/api/v1`: response envelope, auth login,
  form submit) against the shared TS types, not only the plugin SDK
  schemas. The form-submit data shape is flagged as a tracked
  `knownDrift` warning pending cross-repo reconciliation
  (`submitted_at` / `user_authenticated` are in the backend schema but
  not in `IFormSubmitData`).

### [1.2.1] - 2026-05-28

#### Fixed

- `IPluginRegistry` in `@tpfwb/shared/plugin-sdk` is now back in
  sync with the canonical `plugin-registry.schema.json` shipped by
  `tpfwb-backend`. The root version field is the schema's
  `schemaVersion: '1.0'` again (the `registryVersion: number` rename
  introduced in `1.0.4` mis-described the wire format). Added the two
  other canonical root fields, `baseUrl` and `publisher`, as optional
  so the type matches what `scripts/publish-to-registry.mjs` actually
  emits. The pre-existing `name` / `homepage` / `trustKey` /
  `channels` properties are kept as optional legacy helpers and
  flagged in the JSDoc as not part of the canonical schema; they will
  be removed in the next major release once the deeper drift in
  `IPluginRegistryEntry` / `IPluginRegistryVersionEntry` is rewritten
  to match the canonical schema.
- `npm run check:schemas` is green again â€” previously failed because
  `schemaVersion` was missing from the TS mirror after the `1.0.4`
  rename.

#### Migration notes

```ts
// before (1.2.0, broken)
const registry: IPluginRegistry = {
    registryVersion: 1,
    name: 'my-registry',
    plugins: [],
};

// after (1.2.1, matches plugin-registry.schema.json)
const registry: IPluginRegistry = {
    schemaVersion: '1.0',
    publisher: { name: 'my-registry' },
    plugins: [],
};
```

No runtime/installation behaviour changed â€” this only corrects the
shape of the published TS contract that plugin authors compile
against. The backend's `RegistryClient` already reads the canonical
wire format, so installed registries keep working.

### [1.2.0] - 2026-05-28

#### Added

- Canonical plugin runtime-shim contract exported from
  `@tpfwb/shared/plugin-sdk`. This is the single source of truth
  every consumer (host import map, host `globalThis` stash, host
  `/api/plugins/runtime-shim/*` BFF route, plugin Vite build, plugin
  dev-runtime server) now reads from, so the three pieces cannot
  drift apart again:
  - `PLUGIN_RUNTIME_SHIM_SPECIFIERS` â€” readonly list of every bare
    specifier the host shims to plugins. Includes the previously
    missing `react/jsx-dev-runtime` (needed by Vite's React plugin in
    dev mode) and `@mantine/notifications` (consumed by plugins that
    show toast notifications), so dev-server bundles can resolve them
    instead of bundling a second copy of React or Mantine.
  - `PLUGIN_RUNTIME_SHIM_BASE_PATH` â€” `/api/plugins/runtime-shim/`
    constant; the host frontend owns this route.
  - `PLUGIN_RUNTIME_GLOBAL_KEY` â€” `__TPFWB_RUNTIME__` constant.
  - `PLUGIN_RUNTIME_IMPORT_MAP` â€” frozen `Record` derived from the
    specifier list, ready to be `JSON.stringify`ed into the host's
    `<script type="importmap">` tag.
  - `buildPluginRuntimeShimPath(specifier)` â€” string builder for a
    single specifier.
  - `isPluginRuntimeShimSpecifier(value)` â€” runtime type guard.
  - `TPluginRuntimeShimSpecifier` â€” string-literal type union of the
    supported specifiers.
- The plugin SDK contract version bumps from `1.1` to `1.2` to
  reflect the additive surface. Hosts on SDK `1.2+` still accept
  plugins declaring `pluginApiVersion: "1.1"`, so existing plugins
  remain compatible.

#### Changed

- `PLUGIN_API_VERSION` constant: `1.1` â†’ `1.2`. No behavioural
  change for plugins that do not consume the runtime-shim contract
  directly; this only signals which optional SDK surface the host
  exposes.

### [1.1.0] - 2026-05-25

#### Added

- Plugin SDK field-renderer contracts:
  `IFieldRendererDefinition`, `IPluginFieldRendererProps`, and
  `fieldRenderers` on `IPluginRegistration`, so plugins can contribute
  custom CMS section-field editor controls for plugin-owned field types.

#### Changed

- Bumped `PLUGIN_API_VERSION` from `1.0` to `1.1` to reflect the new
  additive plugin SDK surface.
- Re-exported the new field-renderer types from `@tpfwb/shared/plugin-sdk`.

### [1.0.4] - 2026-05-22

#### Added

- New `plugin-sdk` surface for the TPF Workbench plugin ecosystem:
  - `definePlugin()` / `defineMobilePlugin()` helpers for typed plugin
    manifests.
  - `definePluginRealtimeTopic()` topic helpers with template expansion.
  - `usePluginRealtime()` React hook for Mercure topic subscription. The
    hook accepts a `transportFactory` so frontend hosts can inject
    `EventSource` and mobile hosts can inject `react-native-sse` without
    forcing the SDK to depend on either runtime.
- TypeScript mirrors for `IPluginManifest`, `IPluginRegistry`, and
  `IPluginLock` plus the `scripts/check-schema-parity.mjs` script that
  verifies the JSON schemas stay in lockstep with the TS types.
- React is now declared as an **optional peer dependency**
  (`react ^18 || ^19`). Non-React consumers can keep using the package
  without installing React; the `usePluginRealtime` hook is only required
  if you opt into realtime updates.

#### Changed (breaking type contracts)

These changes broaden the schema-mirroring types so they actually match
the canonical JSON Schemas the backend publishes. Plugin authors
upgrading from `1.0.3` need to update any code that constructed these
shapes literally:

- `IPluginRegistry`
  - Renamed `schemaVersion` (string `'1.0'`) to **`registryVersion`**
    (`number`, currently `1`).
  - Added required field `name: string`.
  - Added optional `homepage`, `publishedAt`, `trustKey`, and `channels`
    fields to align with `plugin-registry.schema.json`.
- `IPluginLock`
  - Added required field **`lockfileVersion: number`** (currently `1`).
  - Added required nested object **`sdk: { version: string; pluginApiVersion: string }`**
    so lockfiles always advertise which SDK version they were generated
    against.
  - `plugins` is now `Record<string, IPluginLockEntry>` instead of an
    array â€” keyed by plugin id, which matches the schema and removes
    the need for clients to do an extra lookup.
  - `installMode` is now optional at the top level (per-entry
    `installMode` already exists inside each plugin entry).
- `IPluginManifest`
  - `dataAccess` gained `ownedTables: string[]` and
    `ownedDataTablePrefix?: string` so plugins can declare their owned
    tables for the install-time validator and the purger.

#### Migration notes for plugin authors

```ts
// before (1.0.3)
const registry: IPluginRegistry = {
    schemaVersion: '1.0',
    plugins: [],
};

// after (1.0.4)
const registry: IPluginRegistry = {
    registryVersion: 1,
    name: 'my-registry',
    plugins: [],
};
```

```ts
// before (1.0.3)
const lock: IPluginLock = {
    generatedAt: '...',
    plugins: [],
    installMode: 'managed',
};

// after (1.0.4)
const lock: IPluginLock = {
    lockfileVersion: 1,
    generatedAt: '...',
    sdk: { version: '1.0.4', pluginApiVersion: '1.0' },
    plugins: {},
};
```

Run `npm run check:schemas` (from `tpfwb-shared`) to verify your
TypeScript matches the canonical JSON schemas after the upgrade.

### [1.0.3] - 2026-05-19

 - Adjust types after the DB refactoring

### [1.0.0] - 2026-05-08

First stable release of `@tpfwb/shared`.

#### Added

- Shared TypeScript contracts for pages, styles, auth models, and API payloads.
- A typed `STYLE_REGISTRY` for CMS-driven rendering.
- Common theme token exports and a shared Tailwind preset surface.
- Runtime helpers for:
  - interpolation via `replaceCalcedValues()`
  - condition evaluation via `evaluateCondition()`
  - asset URL normalization via `resolveAssetUrl()`
  - spacing parsing and page-data transformation utilities
- CMS class allow-listing, remapping, and classification helpers.
- Public npm packaging setup for reuse across multiple projects.

#### Included in this release

- Root package exports for the main shared API.
- Subpath exports for:
  - `@tpfwb/shared/registry`
  - `@tpfwb/shared/theme`
  - `@tpfwb/shared/tailwind`
- Generated CJS, ESM, and TypeScript declaration output in `dist/`.
- README publishing instructions and package documentation.

#### Purpose of the 1.0.0 release

This release establishes `@tpfwb/shared` as the source of truth for shared
frontend and mobile contracts in the TPF Workbench ecosystem. The goal of `1.0.0` is
to provide a stable base that other applications can install, build against, and
upgrade using normal npm versioning.
