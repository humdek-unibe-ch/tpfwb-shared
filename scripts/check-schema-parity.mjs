#!/usr/bin/env node
/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/

/**
 * Schema-parity check for the @tpfwb/shared plugin SDK.
 *
 * Confirms that the TypeScript types shipped under `src/plugin-sdk/*.ts`
 * and `src/types/**` still describe every required property of the
 * corresponding JSON Schemas published by the host backend repository.
 * Catches the common drift case where someone adds/renames a required
 * field in a JSON Schema without updating the TS mirror (or vice versa).
 *
 * What this check DOES (strengthened beyond bare token-presence):
 *   1. Comment-stripping — the TS source is stripped of `//` and block
 *      comments BEFORE matching, so a field that survives only in a stale
 *      comment no longer counts as "present" (kills a false-negative class
 *      the previous raw token scan missed).
 *   2. Presence — every required field name of the mapped schema object
 *      must appear as a live token in the comment-stripped TS source.
 *   3. Style child-flag parity (F539) — every `BASE_STYLE_REGISTRY` style is in
 *      `db/seed/styles.sql`; a style with `canHaveChildren: false` has
 *      `can_have_children = 0` and no `rel_styles_allowed_relationships` rows.
 *
 * What this check DELIBERATELY does NOT do (documented limitation): it is
 * a NAME/presence-level guard, not a full TS<->JSON-schema bridge. It does
 * NOT validate:
 *   - required-vs-optional modeling (a schema-`required` field may be
 *     declared `field?:` in the TS mirror — a regex cannot reliably tie a
 *     property to its owning interface, since one file routinely holds both
 *     the authoritative type and an error/partial variant, e.g.
 *     `IBaseApiResponse` (required) next to `IApiError` (`data?`));
 *   - value types (e.g. `acl_version` is `string|null` in the schema but
 *     `string|number|null` in the TS mirror);
 *   - nested object/array SHAPES (e.g. user-data `roles`/`groups` are
 *     arrays of `{id,name,description}` objects in the schema but `string[]`
 *     in `IUserData` today — a real structural drift this guard is blind to);
 *   - enum membership or union narrowing.
 * That deeper, structural drift is caught by the cross-repo
 * `ecosystem-compat.yml` gate, which BUILDS `@tpfwb/shared` and then
 * type-checks + tests the frontend and mobile against the unreleased build —
 * i.e. the TS compiler validates the real shapes where they are actually
 * consumed. Treat this script as the fast first-line *name* guard and
 * `ecosystem-compat` as the authoritative *structural* gate.
 *
 * Exit code 0 = parity OK, 1 = drift detected, 2 = environment / wiring
 * problem (schema files missing, can't load, etc.).
 *
 * Usage:
 *   node scripts/check-schema-parity.mjs
 *
 * Invoked on PRs by `.github/workflows/shared-tests.yml` (the shared gate)
 * and cross-repo by `tpfwb-backend/.github/workflows/ecosystem-compat.yml`.
 * The script tolerates the schemas being absent locally (when working
 * without a backend checkout next to the shared repo) by exiting 0 with a
 * `SKIP` line - intentionally lenient to keep local developers unblocked.
 */

import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
    checkChildFlagParity,
    parseBaseStyleRegistry,
} from './style-child-flag-parity.mjs';
import { checkSyncTagParity } from './sync-tag-parity.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SHARED_ROOT = path.resolve(__dirname, '..');
const BACKEND_ROOT = path.resolve(SHARED_ROOT, '..', 'tpfwb-backend');
const BACKEND_PLUGIN_SCHEMA_DIR = path.join(BACKEND_ROOT, 'docs', 'plugins');
const BACKEND_API_SCHEMA_DIR = path.join(BACKEND_ROOT, 'config', 'schemas', 'api', 'v1');
const BACKEND_STYLES_SEED = path.join(BACKEND_ROOT, 'db', 'seed', 'styles.sql');
const BACKEND_STYLE_RELATIONSHIPS_SEED = path.join(
    BACKEND_ROOT, 'db', 'seed', 'rel_styles_allowed_relationships.sql',
);
const SHARED_STYLE_REGISTRY = path.join(SHARED_ROOT, 'src', 'registry', 'styles.registry.ts');
const BACKEND_SYNC_TAG = path.join(BACKEND_ROOT, 'src', 'Service', 'Sync', 'SyncTag.php');
const SHARED_SYNC_TYPES = path.join(SHARED_ROOT, 'src', 'sync', 'types.ts');

/**
 * Plugin SDK schemas: the TS mirror must contain every top-level required
 * property of the JSON Schema (`mode: 'required'`).
 */
const PLUGIN_SCHEMA_MAPPING = [
    { schemaFile: 'plugin-manifest.schema.json', sourceFile: 'src/plugin-sdk/manifest.ts', label: 'plugin manifest' },
    { schemaFile: 'plugin-registry.schema.json', sourceFile: 'src/plugin-sdk/registry.ts', label: 'plugin registry' },
    { schemaFile: 'plugin-lock.schema.json', sourceFile: 'src/plugin-sdk/lock.ts', label: 'plugin lock file' },
];

/**
 * API response schemas consumed by the frontend/mobile (canonical Testing
 * Rule 25 / 28). `requiredPath` points at the JSON Schema `required` array
 * for the consumed object (the authoritative contract — optional/dev-only
 * fields such as `_debug` are intentionally excluded). Every required field
 * must appear in the shared TS type. `knownDrift: true` downgrades a mismatch
 * to a WARNING (ratchet) for a documented, pre-existing discrepancy that needs
 * cross-repo resolution — never to silently hide NEW drift.
 */
const RESPONSE_SCHEMA_MAPPING = [
    {
        schemaFile: 'common/_response_envelope.json',
        sourceFile: 'src/types/api/envelope.ts',
        label: 'response envelope',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'responses/auth/login.json',
        sourceFile: 'src/types/api/auth.ts',
        label: 'auth login data',
        requiredPath: ['properties', 'data', 'required'],
    },
    {
        // User-data response carries the permission/ACL contract the frontend
        // consumes (roles, permissions, groups, acl_version) plus the profile
        // fields. IUserData is the authoritative shared mirror.
        schemaFile: 'responses/auth/user_data.json',
        sourceFile: 'src/types/auth.ts',
        label: 'auth user-data (permissions / roles / groups / acl_version)',
        requiredPath: ['properties', 'data', 'required'],
    },
    {
        schemaFile: 'responses/admin/page_versions_comparison.json',
        sourceFile: 'src/types/api/page-versions.ts',
        label: 'page version comparison',
        requiredPath: ['properties', 'data', 'properties', 'version1', 'required'],
    },
    {
        schemaFile: 'responses/frontend/plugin_manifest.json',
        sourceFile: 'src/types/api/public-plugins.ts',
        label: 'public plugin manifest entry',
        requiredPath: ['properties', 'data', 'properties', 'plugins', 'items', 'required'],
    },
    {
        // Mercure subscriber bootstrap (live sync, C4). IAuthEventsBootstrap
        // mirrors the data object, including syncTopics (the legacy `topic`
        // field is gone from the schema and the type).
        schemaFile: 'responses/auth/events.json',
        sourceFile: 'src/sync/types.ts',
        label: 'auth events bootstrap (IAuthEventsBootstrap / syncTopics)',
        requiredPath: ['properties', 'data', 'required'],
    },
    {
        // CMS page payload consumed by frontend + mobile renderers. The shared
        // mirror is IPageContent (the `data.page` object).
        schemaFile: 'responses/frontend/get_page.json',
        sourceFile: 'src/types/pages.ts',
        label: 'CMS page payload (IPageContent)',
        requiredPath: ['properties', 'data', 'properties', 'page', 'required'],
    },
    {
        schemaFile: 'responses/frontend/get_page.json',
        sourceFile: 'src/types/api/page.ts',
        label: 'CMS page payload data (page, sync, activity)',
        requiredPath: ['properties', 'data', 'required'],
    },
    {
        schemaFile: 'responses/auth/2fa_required.json',
        sourceFile: 'src/types/api/auth.ts',
        label: 'auth two-factor required (ILogin2faRequired)',
        requiredPath: ['properties', 'data', 'required'],
    },
    {
        schemaFile: 'responses/auth/activity.json',
        sourceFile: 'src/types/auth.ts',
        label: 'user-data activity (IUserActivity)',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'responses/auth/device_registered.json',
        sourceFile: 'src/types/api/auth.ts',
        label: 'device registered (registered)',
        requiredPath: ['properties', 'data', 'required'],
    },
    {
        schemaFile: 'responses/auth/device_removed.json',
        sourceFile: 'src/types/api/auth.ts',
        label: 'device removed (removed)',
        requiredPath: ['properties', 'data', 'required'],
    },
    {
        schemaFile: 'responses/frontend/activity_events.json',
        sourceFile: 'src/types/api/activity.ts',
        label: 'activity events answer (accepted, dropped)',
        requiredPath: ['properties', 'data', 'required'],
    },
    {
        schemaFile: 'responses/admin/activity/events.json',
        sourceFile: 'src/types/api/activity.ts',
        label: 'activity log (events, pagination)',
        requiredPath: ['properties', 'data', 'required'],
    },
    {
        // Top-level keys of the activity log are `events` and `pagination`; this
        // entry compares the nested pagination names (`pageSize`, `totalCount`, …)
        // so a rename like `total` cannot slip through.
        schemaFile: 'responses/admin/activity/events.json',
        sourceFile: 'src/types/api/activity.ts',
        label: 'activity log pagination (page, pageSize, totalCount, …)',
        requiredPath: ['properties', 'data', 'properties', 'pagination', 'required'],
    },
    {
        schemaFile: 'responses/admin/data_query_preview.json',
        sourceFile: 'src/types/api/data-config.ts',
        label: 'data source preview',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'responses/frontend/notification_opened.json',
        sourceFile: 'src/types/api/push.ts',
        label: 'notification opened (opened)',
        requiredPath: ['properties', 'data', 'required'],
    },
    {
        schemaFile: 'responses/admin/push/apps.json',
        sourceFile: 'src/types/api/push.ts',
        label: 'firebase apps list (apps)',
        requiredPath: ['properties', 'data', 'required'],
    },
    {
        schemaFile: 'responses/admin/push/_item.json',
        sourceFile: 'src/types/api/push.ts',
        label: 'firebase app item (IFirebaseApp)',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'responses/admin/push/app_deleted.json',
        sourceFile: 'src/types/api/push.ts',
        label: 'firebase app deleted (deleted)',
        requiredPath: ['properties', 'data', 'required'],
    },
    {
        schemaFile: 'responses/admin/data/rows.json',
        sourceFile: 'src/types/api/data-config.ts',
        label: 'admin data rows (rows, optionLabelMaps, pagination)',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'responses/admin/data_query_preview.json',
        sourceFile: 'src/types/api/data-config.ts',
        label: 'data query preview (IQueryPreviewData)',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'responses/admin/scheduled_jobs/runner_status.json',
        sourceFile: 'src/types/api/scheduled-jobs.ts',
        label: 'runner status (settings, last_run, queue, health)',
        requiredPath: ['allOf', 1, 'properties', 'data', 'required'],
    },
    {
        schemaFile: 'responses/admin/scheduled_jobs/runner_status.json',
        sourceFile: 'src/types/api/scheduled-jobs.ts',
        label: 'runner settings (env timings and writable keys)',
        requiredPath: ['allOf', 1, 'properties', 'data', 'properties', 'settings', 'required'],
    },
    {
        schemaFile: 'responses/admin/cms/cms_preferences.json',
        sourceFile: 'src/types/api/admin.ts',
        label: 'cms preferences (request_log_retention_days)',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'responses/admin/groups/group.json',
        sourceFile: 'src/types/api/admin.ts',
        label: 'admin group (track_activity)',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'responses/admin/groups/groups.json',
        sourceFile: 'src/types/api/admin.ts',
        label: 'admin groups list items (track_activity)',
        requiredPath: ['properties', 'groups', 'items', 'required'],
    },
    {
        schemaFile: 'responses/admin/users/users.json',
        sourceFile: 'src/types/api/admin.ts',
        label: 'admin users list (users, pagination)',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'responses/admin/users/user.json',
        sourceFile: 'src/types/api/admin.ts',
        label: 'admin user item (id, email)',
        requiredPath: ['required'],
    },
    {
        // Mobile version floors + tpfwb-mobile-config texts (F424 / fix-1).
        // IClientVersionInfo mirrors data; nested IClientUpdateTexts holds the nine labels.
        schemaFile: 'responses/frontend/client_version.json',
        sourceFile: 'src/api/clientVersion.ts',
        label: 'client version info (IClientVersionInfo)',
        requiredPath: ['properties', 'data', 'required'],
    },

    {
        // IFormSubmitData mirrors the real FormController contract {record_id,
        // section_id, page_id, submitted_at, user_authenticated, version}. The
        // legacy success/message/redirect_url fields are gone (one shape per contract).
        schemaFile: 'responses/frontend/form_submitted.json',
        sourceFile: 'src/types/api/forms.ts',
        label: 'form submit data',
        requiredPath: ['allOf', 1, 'properties', 'data', 'required'],
    },
    {
        // Form UPDATE returns a distinct shape (updated_at, no user_authenticated)
        // mirrored by IFormUpdateData.
        schemaFile: 'responses/frontend/form_updated.json',
        sourceFile: 'src/types/api/forms.ts',
        label: 'form update data',
        requiredPath: ['allOf', 1, 'properties', 'data', 'required'],
    },
    {
        // Instance-scoped system version summary consumed by the admin
        // maintenance UI (ISystemVersion).
        schemaFile: 'responses/admin/system_version.json',
        sourceFile: 'src/types/api/system.ts',
        label: 'system version data (ISystemVersion)',
        requiredPath: ['properties', 'data', 'required'],
    },
    {
        // Aggregated instance-scoped health/status consumed by the admin
        // maintenance UI (ISystemHealth).
        schemaFile: 'responses/admin/system_health.json',
        sourceFile: 'src/types/api/system.ts',
        label: 'system health data (ISystemHealth)',
        requiredPath: ['properties', 'data', 'required'],
    },
    {
        // Maintenance-mode state read/written by the admin maintenance UI
        // (ISystemMaintenance).
        schemaFile: 'responses/admin/system_maintenance.json',
        sourceFile: 'src/types/api/system.ts',
        label: 'system maintenance data (ISystemMaintenance)',
        requiredPath: ['properties', 'data', 'required'],
    },
    {
        // Security advisories filtered to installed components, consumed by the
        // admin maintenance UI (ISystemAdvisories).
        schemaFile: 'responses/admin/system_advisories.json',
        sourceFile: 'src/types/api/system.ts',
        label: 'system advisories data (ISystemAdvisories)',
        requiredPath: ['properties', 'data', 'required'],
    },
    {
        // Update preflight result consumed by the admin maintenance UI
        // (IUpdatePreflight).
        schemaFile: 'responses/admin/update_preflight.json',
        sourceFile: 'src/types/api/system.ts',
        label: 'update preflight data (IUpdatePreflight)',
        requiredPath: ['properties', 'data', 'required'],
    },
    {
        // Update operation status consumed by the admin maintenance UI
        // (IUpdateStatus).
        schemaFile: 'responses/admin/update_status.json',
        sourceFile: 'src/types/api/system.ts',
        label: 'update status data (IUpdateStatus)',
        requiredPath: ['properties', 'data', 'required'],
    },
    {
        // Registry-published core versions feeding the admin update picker
        // (IUpdateReleases).
        schemaFile: 'responses/admin/update_releases.json',
        sourceFile: 'src/types/api/system.ts',
        label: 'update releases data (IUpdateReleases)',
        requiredPath: ['properties', 'data', 'required'],
    },
    {
        // Frontend-only update request acknowledgement (202) consumed by the
        // admin maintenance UI (IFrontendUpdateRequestResponse) — carries
        // kind:'frontend' + the targeted frontend version.
        schemaFile: 'responses/admin/frontend_update_request.json',
        sourceFile: 'src/types/api/system.ts',
        label: 'frontend update request data (IFrontendUpdateRequestResponse)',
        requiredPath: ['properties', 'data', 'required'],
    },
    {
        // Admin mint response consumed by the frontend BFF/mobile preview panel.
        schemaFile: 'responses/admin/mobile_preview_session.json',
        sourceFile: 'src/types/api/mobile-preview.ts',
        label: 'mobile preview session data (IMobilePreviewSessionData)',
        requiredPath: ['properties', 'data', 'required'],
    },
    {
        // Public exchange response consumed by the mobile-preview web image.
        schemaFile: 'responses/frontend/mobile_preview_exchange.json',
        sourceFile: 'src/types/api/mobile-preview.ts',
        label: 'mobile preview exchange data (IMobilePreviewExchangeData)',
        requiredPath: ['properties', 'data', 'required'],
    },
    {
        // Soft delete of a record (form or list): carries the new record version.
        schemaFile: 'responses/frontend/form_deleted.json',
        sourceFile: 'src/types/api/forms.ts',
        label: 'form delete data (IFormDeleteData)',
        requiredPath: ['allOf', 1, 'properties', 'data', 'required'],
    },
    // -- entry-form-list / data-view (docs/reference/api/22-form-lists.md) --------
    // The list state is embedded in the page payload (`list_state`) and served by
    // GET /lists/{section_id}/state; one common schema describes both. Nested
    // objects get their own entry so a renamed required field is caught per shape.
    {
        schemaFile: 'common/_form_list_state.json',
        sourceFile: 'src/types/api/form-lists.ts',
        label: 'form list state (IFormListState)',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'common/_form_list_state.json',
        sourceFile: 'src/types/api/form-lists.ts',
        label: 'form list info (IFormListInfo)',
        requiredPath: ['properties', 'list', 'required'],
    },
    {
        schemaFile: 'common/_form_list_state.json',
        sourceFile: 'src/types/api/form-lists.ts',
        label: 'form list column (IFormListColumn)',
        requiredPath: ['properties', 'columns', 'items', 'required'],
    },
    {
        schemaFile: 'common/_form_list_state.json',
        sourceFile: 'src/types/api/form-lists.ts',
        label: 'form list control (IFormListControl)',
        requiredPath: ['properties', 'controls', 'items', 'required'],
    },
    {
        schemaFile: 'common/_form_list_state.json',
        sourceFile: 'src/types/api/form-lists.ts',
        label: 'form list control option (IFormListControlOption)',
        requiredPath: ['properties', 'controls', 'items', 'properties', 'options', 'items', 'required'],
    },
    {
        schemaFile: 'common/_form_list_state.json',
        sourceFile: 'src/types/api/form-lists.ts',
        label: 'form list served state (IFormListServedState)',
        requiredPath: ['properties', 'state', 'required'],
    },
    {
        schemaFile: 'common/_form_list_state.json',
        sourceFile: 'src/types/api/form-lists.ts',
        label: 'form list sort (IFormListSort)',
        requiredPath: ['properties', 'state', 'properties', 'sort', 'items', 'required'],
    },
    {
        schemaFile: 'common/_form_list_state.json',
        sourceFile: 'src/types/api/form-lists.ts',
        label: 'form list capabilities (IFormListCapabilities)',
        requiredPath: ['properties', 'capabilities', 'required'],
    },
    {
        schemaFile: 'common/_form_list_state.json',
        sourceFile: 'src/types/api/form-lists.ts',
        label: 'form list quick action info (IFormListQuickActionInfo)',
        requiredPath: ['properties', 'capabilities', 'properties', 'quick_actions', 'items', 'required'],
    },
    {
        schemaFile: 'common/_form_list_state.json',
        sourceFile: 'src/types/api/form-lists.ts',
        label: 'form list row (IFormListRow)',
        requiredPath: ['properties', 'rows', 'items', 'required'],
    },
    {
        schemaFile: 'common/_form_list_state.json',
        sourceFile: 'src/types/api/form-lists.ts',
        label: 'form list pagination (IFormListPagination)',
        requiredPath: ['properties', 'pagination', 'required'],
    },
    {
        schemaFile: 'common/_form_list_state.json',
        sourceFile: 'src/types/api/form-lists.ts',
        label: 'form list selected record (IFormListSelected)',
        requiredPath: ['properties', 'selected', 'required'],
    },
    {
        // Why a list on a page has no state (`list_error`); the page is still served.
        schemaFile: 'common/_form_list_error.json',
        sourceFile: 'src/types/api/form-lists.ts',
        label: 'form list error (IFormListError)',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'responses/frontend/form_list_history.json',
        sourceFile: 'src/types/api/form-lists.ts',
        label: 'form list history data (IFormListHistoryData)',
        requiredPath: ['allOf', 1, 'properties', 'data', 'required'],
    },
    {
        schemaFile: 'responses/frontend/form_list_version.json',
        sourceFile: 'src/types/api/form-lists.ts',
        label: 'form list version data (IFormListVersionData)',
        requiredPath: ['allOf', 1, 'properties', 'data', 'required'],
    },
    {
        schemaFile: 'responses/frontend/form_list_version.json',
        sourceFile: 'src/types/api/form-lists.ts',
        label: 'form list version revision (revision + changes)',
        requiredPath: ['allOf', 1, 'properties', 'data', 'properties', 'revision', 'required'],
    },
    {
        schemaFile: 'responses/frontend/form_list_version.json',
        sourceFile: 'src/types/api/form-lists.ts',
        label: 'form list version state (version + fields)',
        requiredPath: ['allOf', 1, 'properties', 'data', 'properties', 'state', 'required'],
    },
    {
        schemaFile: 'responses/frontend/form_list_compare.json',
        sourceFile: 'src/types/api/form-lists.ts',
        label: 'form list compare data (IFormListCompareData)',
        requiredPath: ['allOf', 1, 'properties', 'data', 'required'],
    },
    {
        // The restore answer is a preview (`dry_run: true`) or a result; both carry `dry_run`.
        schemaFile: 'responses/frontend/form_list_restore.json',
        sourceFile: 'src/types/api/form-lists.ts',
        label: 'form list restore data (TFormListRestoreData)',
        requiredPath: ['allOf', 1, 'properties', 'data', 'required'],
    },
    {
        schemaFile: 'responses/frontend/form_list_action.json',
        sourceFile: 'src/types/api/form-lists.ts',
        label: 'form list quick action data (IFormListQuickActionData)',
        requiredPath: ['allOf', 1, 'properties', 'data', 'required'],
    },
    {
        schemaFile: 'responses/admin/data/record_history.json',
        sourceFile: 'src/types/api/form-lists.ts',
        label: 'admin data record history (IAdminDataRecordHistoryResponse)',
        requiredPath: ['allOf', 1, 'properties', 'data', 'required'],
    },
    {
        schemaFile: 'responses/admin/data/record_version.json',
        sourceFile: 'src/types/api/form-lists.ts',
        label: 'admin data record version (IAdminDataRecordVersionResponse)',
        requiredPath: ['allOf', 1, 'properties', 'data', 'required'],
    },
    {
        schemaFile: 'responses/admin/data/record_compare.json',
        sourceFile: 'src/types/api/form-lists.ts',
        label: 'admin data record compare (IAdminDataRecordCompareResponse)',
        requiredPath: ['allOf', 1, 'properties', 'data', 'required'],
    },
    {
        schemaFile: 'responses/admin/data/record_restore.json',
        sourceFile: 'src/types/api/form-lists.ts',
        label: 'admin data record restore (IAdminDataRecordRestoreResponse)',
        requiredPath: ['allOf', 1, 'properties', 'data', 'required'],
    },
    // -- December revision rework (C5–C7, C9–C19) --------------------------------
    {
        schemaFile: 'responses/frontend/users_managed.json',
        sourceFile: 'src/types/api/managed-users.ts',
        label: 'managed users data (IManagedUsersData, C6)',
        requiredPath: ['allOf', 1, 'properties', 'data', 'required'],
    },
    {
        schemaFile: 'responses/frontend/users_managed.json',
        sourceFile: 'src/types/api/managed-users.ts',
        label: 'managed user item (IManagedUserItem, C6)',
        requiredPath: ['allOf', 1, 'properties', 'data', 'properties', 'items', 'items', 'required'],
    },
    {
        schemaFile: 'responses/admin/users/user_timeline.json',
        sourceFile: 'src/types/api/timeline.ts',
        label: 'user timeline data (IUserTimelineData, C7)',
        requiredPath: ['allOf', 1, 'properties', 'data', 'required'],
    },
    {
        schemaFile: 'responses/admin/users/user_timeline.json',
        sourceFile: 'src/types/api/timeline.ts',
        label: 'timeline subject (ITimelineSubject, C7/C11)',
        requiredPath: ['allOf', 1, 'properties', 'data', 'properties', 'subject', 'required'],
    },
    {
        schemaFile: 'responses/admin/users/user_timeline.json',
        sourceFile: 'src/types/api/timeline.ts',
        label: 'timeline event (ITimelineEvent, C7)',
        requiredPath: ['allOf', 1, 'properties', 'data', 'properties', 'events', 'items', 'required'],
    },
    {
        schemaFile: 'responses/admin/users/user_timeline.json',
        sourceFile: 'src/types/api/timeline.ts',
        label: 'timeline actor (ITimelineActor, C7)',
        requiredPath: [
            'allOf', 1, 'properties', 'data', 'properties', 'events', 'items', 'properties', 'actor', 'required',
        ],
    },
    {
        schemaFile: 'responses/admin/revision_history.json',
        sourceFile: 'src/types/api/revisions.ts',
        label: 'admin revision history (IRevisionHistoryData, C2)',
        requiredPath: ['allOf', 1, 'properties', 'data', 'required'],
    },
    {
        schemaFile: 'responses/admin/revision_history.json',
        sourceFile: 'src/types/api/revisions.ts',
        label: 'revision history item (IRevisionHistoryItem, C2)',
        requiredPath: ['allOf', 1, 'properties', 'data', 'properties', 'items', 'items', 'required'],
    },
    {
        schemaFile: 'responses/admin/actions/action.json',
        sourceFile: 'src/types/api/actions.ts',
        label: 'action detail (IAction, C5)',
        requiredPath: ['required'],
    },
    {
        // The list is `{ actions, pagination }`; `IActionsListResponse` once typed it as an array of actions.
        schemaFile: 'responses/admin/actions/actions.json',
        sourceFile: 'src/types/api/actions.ts',
        label: 'actions list (IActionsList, C5)',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'responses/admin/actions/actions.json',
        sourceFile: 'src/types/api/actions.ts',
        label: 'actions list paging (IActionsPagination)',
        requiredPath: ['properties', 'pagination', 'required'],
    },
    {
        schemaFile: 'responses/admin/actions/trigger_outcome.json',
        sourceFile: 'src/types/api/actions.ts',
        label: 'trigger outcome (ITriggerOutcome, C5)',
        requiredPath: ['required'],
    },
    {
        // The dry-run answer wraps the outcome: `data` is `{ outcome }`, not the outcome itself.
        // `IActionDryRunResponse` once typed `data` as the outcome; the row keeps that from coming back.
        schemaFile: 'responses/admin/actions/action_dry_run_envelope.json',
        sourceFile: 'src/types/api/actions.ts',
        label: 'action dry run data (IActionDryRunResponse, C5)',
        requiredPath: ['allOf', 1, 'properties', 'data', 'required'],
    },
    {
        schemaFile: 'responses/admin/scheduled_jobs/scheduled_job_item.json',
        sourceFile: 'src/types/api/scheduled-jobs.ts',
        label: 'scheduled job list item (IScheduledJobListItem, C5/C18)',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'responses/admin/scheduled_jobs/scheduled_job.json',
        sourceFile: 'src/types/api/scheduled-jobs.ts',
        label: 'scheduled job detail (IScheduledJobDetail, C5/C18)',
        requiredPath: ['allOf', 1, 'properties', 'data', 'required'],
    },
    {
        schemaFile: 'responses/admin/scheduled_jobs/delivery_resolved.json',
        sourceFile: 'src/types/api/scheduled-jobs.ts',
        label: 'delivery resolved (IDeliveryResolvedData, C18)',
        requiredPath: ['allOf', 1, 'properties', 'data', 'required'],
    },
    {
        schemaFile: 'responses/admin/attention/_attention_item.json',
        sourceFile: 'src/types/api/attention.ts',
        label: 'attention item (IAttentionItem, C13)',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'responses/admin/attention/attention_list.json',
        sourceFile: 'src/types/api/attention.ts',
        label: 'attention list (IAttentionListData, C13)',
        requiredPath: ['allOf', 1, 'properties', 'data', 'required'],
    },
    {
        schemaFile: 'responses/admin/data/record_exclusion.json',
        sourceFile: 'src/types/api/revisions.ts',
        label: 'record exclusion (IRecordExclusionData, C12)',
        requiredPath: ['allOf', 1, 'properties', 'data', 'required'],
    },
    {
        schemaFile: 'responses/admin/restored.json',
        sourceFile: 'src/types/api/revisions.ts',
        label: 'admin restored (IAdminRestoredData, C3)',
        requiredPath: ['allOf', 1, 'properties', 'data', 'required'],
    },
];

/**
 * Request schemas for public endpoints consumed by the frontend/mobile. Every
 * required request field must be present in the shared TS request DTO so the
 * cross-repo contract (Testing Rule 25) covers the request side too.
 */
const REQUEST_SCHEMA_MAPPING = [
    {
        schemaFile: 'requests/auth/forgot_password.json',
        sourceFile: 'src/types/api/auth.ts',
        label: 'auth forgot-password request (IForgotPasswordRequest)',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'requests/auth/reset_password.json',
        sourceFile: 'src/types/api/auth.ts',
        label: 'auth reset-password request (IResetPasswordRequest)',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'requests/auth/2fa_verify.json',
        sourceFile: 'src/types/api/auth.ts',
        label: 'auth two-factor verify (ITwoFactorVerifyRequest)',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'requests/auth/register_device.json',
        sourceFile: 'src/types/api/auth.ts',
        label: 'register device request (IRegisterDeviceRequest)',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'requests/auth/remove_device.json',
        sourceFile: 'src/types/api/auth.ts',
        label: 'remove device request (IRemoveDeviceRequest)',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'requests/auth/logout.json',
        sourceFile: 'src/types/api/auth.ts',
        label: 'logout request (ILogoutRequest)',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'requests/auth/activity_preference.json',
        sourceFile: 'src/types/api/activity.ts',
        label: 'activity preference request (IActivityPreferenceRequest)',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'requests/frontend/activity_events.json',
        sourceFile: 'src/types/api/activity.ts',
        label: 'activity events request (IActivityEventsRequest)',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'requests/frontend/notification_opened.json',
        sourceFile: 'src/types/api/push.ts',
        label: 'notification opened request (INotificationOpenedRequest)',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'requests/admin/push/create_app.json',
        sourceFile: 'src/types/api/push.ts',
        label: 'create firebase app request (ICreateFirebaseAppRequest)',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'requests/admin/push/update_app.json',
        sourceFile: 'src/types/api/push.ts',
        label: 'update firebase app request (IUpdateFirebaseAppRequest)',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'requests/admin/data_query_preview.json',
        sourceFile: 'src/types/api/data-config.ts',
        label: 'data query preview request (IQueryPreviewRequest)',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'requests/admin/update_runner_settings.json',
        sourceFile: 'src/types/api/scheduled-jobs.ts',
        label: 'update runner settings request (IUpdateRunnerSettingsRequest)',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'requests/admin/activity_settings_update.json',
        sourceFile: 'src/types/api/activity.ts',
        label: 'activity settings update request (IActivitySettingsUpdateRequest)',
        requiredPath: ['required'],
    },
    {
        // Instance-scoped update request. The schema deliberately forbids
        // `instance_id` (server-derived); the TS DTO IUpdateRequest matches.
        schemaFile: 'requests/admin/update_request.json',
        sourceFile: 'src/types/api/system.ts',
        label: 'system update request (IUpdateRequest)',
        requiredPath: ['required'],
    },
    {
        // Instance-scoped maintenance toggle. The schema forbids `instance_id`
        // (server-derived); the TS DTO IMaintenanceSetRequest matches.
        schemaFile: 'requests/admin/maintenance_set.json',
        sourceFile: 'src/types/api/system.ts',
        label: 'system maintenance set request (IMaintenanceSetRequest)',
        requiredPath: ['required'],
    },
    {
        // Instance-scoped FRONTEND-only update request. The schema forbids
        // `instance_id` AND the destructive-migration risk fields (a frontend
        // swap is stateless); the TS DTO IFrontendUpdateRequest matches.
        schemaFile: 'requests/admin/frontend_update_request.json',
        sourceFile: 'src/types/api/system.ts',
        label: 'system frontend update request (IFrontendUpdateRequest)',
        requiredPath: ['required'],
    },
    {
        // Admin mobile-preview mint request. All scope fields are optional, but
        // the mapping keeps this schema in the explicit parity inventory.
        schemaFile: 'requests/admin/mobile_preview_session.json',
        sourceFile: 'src/types/api/mobile-preview.ts',
        label: 'mobile preview session request (IMobilePreviewSessionRequest)',
        requiredPath: ['required'],
    },
    {
        // Public mobile-preview exchange request consumed by the preview image.
        schemaFile: 'requests/frontend/mobile_preview_exchange.json',
        sourceFile: 'src/types/api/mobile-preview.ts',
        label: 'mobile preview exchange request (IMobilePreviewExchangeRequest)',
        requiredPath: ['required'],
    },
    {
        // Record delete: the schema declares `expected_version` optional ONLY so the server's
        // refusal (400 expected_version_required) can carry its reason; the TS type requires it.
        schemaFile: 'requests/frontend/delete_form.json',
        sourceFile: 'src/types/api/forms.ts',
        label: 'form delete request (IFormDeleteRequest)',
        requiredPath: ['required'],
    },
    {
        // Record update: same as the delete above for `expected_version`; `preview` is optional on both sides.
        schemaFile: 'requests/frontend/update_form.json',
        sourceFile: 'src/types/api/forms.ts',
        label: 'form update request (IFormUpdateRequest)',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'requests/frontend/list_quick_action.json',
        sourceFile: 'src/types/api/form-lists.ts',
        label: 'form list quick action request (IFormListQuickActionRequest)',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'requests/frontend/list_restore.json',
        sourceFile: 'src/types/api/form-lists.ts',
        label: 'form list restore request (IFormListRestoreRequest)',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'requests/admin/data/record_restore.json',
        sourceFile: 'src/types/api/form-lists.ts',
        label: 'admin data record restore request (IAdminDataRecordRestoreRequest)',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'requests/admin/resolve_delivery.json',
        sourceFile: 'src/types/api/scheduled-jobs.ts',
        label: 'resolve delivery request (IResolveDeliveryRequest, C18)',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'requests/admin/resolve_attention.json',
        sourceFile: 'src/types/api/attention.ts',
        label: 'resolve attention request (IResolveAttentionRequest, C13)',
        requiredPath: ['required'],
    },
    {
        schemaFile: 'requests/admin/exclude_data_record.json',
        sourceFile: 'src/types/api/revisions.ts',
        label: 'exclude data record request (IExcludeDataRecordRequest, C12)',
        requiredPath: ['required'],
    },
];

let drift = false;
const lines = [];
const log = (line) => lines.push(line);

function getByPath(obj, segments) {
    let cur = obj;
    for (const seg of segments) {
        if (cur == null || typeof cur !== 'object') return undefined;
        cur = cur[seg];
    }
    return cur;
}

/**
 * Strip `//` line comments and block comments from TS source so a field
 * that only survives in a comment is not mistaken for a live declaration.
 * (String-literal contents are left intact; that is acceptable here since
 * we only match field-name tokens, not arbitrary prose.)
 */
function stripComments(source) {
    return source
        .replace(/\/\*[\s\S]*?\*\//g, ' ')
        .replace(/(^|[^:])\/\/[^\n]*/g, '$1 ');
}

function escapeToken(token) {
    return token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function tokenPresent(source, token) {
    return new RegExp(`\\b${escapeToken(token)}\\b`).test(source);
}

async function readJson(file) {
    return JSON.parse(await readFile(file, 'utf8'));
}

/** Plugin SDK schemas: check top-level required props against the TS mirror. */
async function checkPluginSchemas() {
    if (!existsSync(BACKEND_PLUGIN_SCHEMA_DIR)) {
        log(`SKIP: backend plugin schema dir not found at ${BACKEND_PLUGIN_SCHEMA_DIR} (sibling backend checkout required).`);
        return;
    }
    for (const { schemaFile, sourceFile, label } of PLUGIN_SCHEMA_MAPPING) {
        const schemaPath = path.join(BACKEND_PLUGIN_SCHEMA_DIR, schemaFile);
        const sourcePath = path.resolve(SHARED_ROOT, sourceFile);
        if (!existsSync(schemaPath)) { log(`ERROR: schema missing for ${label}: ${schemaPath}`); drift = true; continue; }
        if (!existsSync(sourcePath)) { log(`ERROR: SDK source missing for ${label}: ${sourcePath}`); drift = true; continue; }

        const schemaJson = await readJson(schemaPath);
        const sourceCode = stripComments(await readFile(sourcePath, 'utf8'));
        const required = Array.isArray(schemaJson.required) ? schemaJson.required : [];
        if (required.length === 0) { log(`WARN: ${label} schema has no top-level "required"; nothing to check.`); continue; }

        const missing = required.filter((p) => !tokenPresent(sourceCode, p));
        if (missing.length === 0) {
            log(`OK:    ${label} - all ${required.length} required properties present in ${sourceFile}.`);
        } else {
            drift = true;
            log(`DRIFT: ${label} - required schema properties missing from ${sourceFile}: ${missing.join(', ')}`);
        }
    }
}

/** API response schemas: check consumed data fields against the TS type. */
async function checkResponseSchemas() {
    if (!existsSync(BACKEND_API_SCHEMA_DIR)) {
        log(`SKIP: backend API schema dir not found at ${BACKEND_API_SCHEMA_DIR} (sibling backend checkout required).`);
        return;
    }
    for (const { schemaFile, sourceFile, label, requiredPath, knownDrift } of RESPONSE_SCHEMA_MAPPING) {
        const schemaPath = path.join(BACKEND_API_SCHEMA_DIR, schemaFile);
        const sourcePath = path.resolve(SHARED_ROOT, sourceFile);
        if (!existsSync(schemaPath)) { log(`ERROR: response schema missing for ${label}: ${schemaPath}`); drift = true; continue; }
        if (!existsSync(sourcePath)) { log(`ERROR: TS type missing for ${label}: ${sourcePath}`); drift = true; continue; }

        const schemaJson = await readJson(schemaPath);
        const sourceCode = stripComments(await readFile(sourcePath, 'utf8'));
        const fields = getByPath(schemaJson, requiredPath);
        if (!Array.isArray(fields)) {
            log(`WARN: ${label} - required path [${requiredPath.join('.')}] not found in ${schemaFile}; skipping.`);
            continue;
        }

        const missing = fields.filter((f) => !tokenPresent(sourceCode, f));
        if (missing.length === 0) {
            log(`OK:    ${label} - all ${fields.length} required response fields present in ${sourceFile}.`);
        } else if (knownDrift) {
            log(`WARN(known-drift): ${label} - fields missing from ${sourceFile}: ${missing.join(', ')} (needs cross-repo reconciliation).`);
        } else {
            drift = true;
            log(`DRIFT: ${label} - response fields missing from ${sourceFile}: ${missing.join(', ')}`);
        }
    }
}

/** Request schemas: check required request fields against the TS request DTO. */
async function checkRequestSchemas() {
    if (!existsSync(BACKEND_API_SCHEMA_DIR)) {
        log(`SKIP: backend API schema dir not found at ${BACKEND_API_SCHEMA_DIR} (sibling backend checkout required).`);
        return;
    }
    for (const { schemaFile, sourceFile, label, requiredPath } of REQUEST_SCHEMA_MAPPING) {
        const schemaPath = path.join(BACKEND_API_SCHEMA_DIR, schemaFile);
        const sourcePath = path.resolve(SHARED_ROOT, sourceFile);
        if (!existsSync(schemaPath)) { log(`ERROR: request schema missing for ${label}: ${schemaPath}`); drift = true; continue; }
        if (!existsSync(sourcePath)) { log(`ERROR: TS type missing for ${label}: ${sourcePath}`); drift = true; continue; }

        const schemaJson = await readJson(schemaPath);
        const sourceCode = stripComments(await readFile(sourcePath, 'utf8'));
        const fields = getByPath(schemaJson, requiredPath);
        if (!Array.isArray(fields)) {
            log(`WARN: ${label} - required path [${requiredPath.join('.')}] not found in ${schemaFile}; skipping.`);
            continue;
        }

        const missing = fields.filter((f) => !tokenPresent(sourceCode, f));
        if (missing.length === 0) {
            log(`OK:    ${label} - all ${fields.length} required request fields present in ${sourceFile}.`);
        } else {
            drift = true;
            log(`DRIFT: ${label} - request fields missing from ${sourceFile}: ${missing.join(', ')}`);
        }
    }
}

/**
 * F539: every BASE_STYLE_REGISTRY style is in the seed; canHaveChildren:false
 * ↔ seed can_have_children=0 and no allowed-children rows. Plugin styles are
 * outside BASE_STYLE_REGISTRY and are not checked here.
 */
async function checkStyleChildFlags() {
    if (!existsSync(BACKEND_STYLES_SEED) || !existsSync(BACKEND_STYLE_RELATIONSHIPS_SEED)) {
        log(`SKIP: backend style seed not found at ${BACKEND_STYLES_SEED} (sibling backend checkout required).`);
        return;
    }
    if (!existsSync(SHARED_STYLE_REGISTRY)) {
        log(`ERROR: style registry missing: ${SHARED_STYLE_REGISTRY}`);
        drift = true;
        return;
    }
    const registry = parseBaseStyleRegistry(await readFile(SHARED_STYLE_REGISTRY, 'utf8'));
    const stylesSql = await readFile(BACKEND_STYLES_SEED, 'utf8');
    const relationshipsSql = await readFile(BACKEND_STYLE_RELATIONSHIPS_SEED, 'utf8');
    const result = checkChildFlagParity(registry, stylesSql, relationshipsSql);
    for (const line of result.lines) {
        log(line);
    }
    if (result.drift) {
        drift = true;
    }
}

/**
 * Sync tag pattern parity (F502): SYNC_TAG_PATTERN must match SyncTag::PATTERN.
 */
async function checkSyncTags() {
    if (!existsSync(BACKEND_SYNC_TAG)) {
        log(`SKIP: backend SyncTag.php not found at ${BACKEND_SYNC_TAG} (sibling backend checkout required).`);
        return;
    }
    if (!existsSync(SHARED_SYNC_TYPES)) {
        log(`ERROR: sync types missing: ${SHARED_SYNC_TYPES}`);
        drift = true;
        return;
    }
    const problems = checkSyncTagParity(
        await readFile(BACKEND_SYNC_TAG, 'utf8'),
        await readFile(SHARED_SYNC_TYPES, 'utf8'),
    );
    if (problems.length === 0) {
        log('OK:    sync tag pattern matches SyncTag::PATTERN.');
        return;
    }
    drift = true;
    for (const problem of problems) {
        log(`DRIFT: ${problem}`);
    }
}

await checkPluginSchemas();
await checkResponseSchemas();
await checkRequestSchemas();
await checkStyleChildFlags();
await checkSyncTags();

const count = (prefix) => lines.filter((l) => l.startsWith(prefix)).length;
const total = PLUGIN_SCHEMA_MAPPING.length + RESPONSE_SCHEMA_MAPPING.length + REQUEST_SCHEMA_MAPPING.length;
log('');
log(
    `SUMMARY: ${count('OK:')} OK, ${count('DRIFT:')} DRIFT, ${count('ERROR:')} ERROR, `
    + `${count('WARN')} WARN, ${count('SKIP')} SKIP across ${total} contracts (+ style child-flag).`,
);
log(
    drift
        ? 'RESULT: FAIL — contract drift detected. Align the named shared TS type with the backend JSON schema (or vice versa), then re-run.'
        : 'RESULT: OK — shared TS types cover every checked backend response/SDK schema contract.',
);

process.stdout.write(`${lines.join('\n')}\n`);
process.exit(drift ? 1 : 0);
