/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/
/**
 * Frontend-only subset of /cms-api/v1/* endpoints. The web frontend keeps
 * its admin endpoints local. The mobile app consumes only what's here.
 */
import type { TSystemTextAudience } from '../types/api/texts';

export const API_VERSION_PREFIX = '/cms-api/v1';

export const ENDPOINTS = {
    AUTH: {
        LOGIN: `${API_VERSION_PREFIX}/auth/login`,
        TWO_FACTOR_VERIFY: `${API_VERSION_PREFIX}/auth/two-factor-verify`,
        LOGOUT: `${API_VERSION_PREFIX}/auth/logout`,
        REFRESH: `${API_VERSION_PREFIX}/auth/refresh-token`,
        FORGOT_PASSWORD: `${API_VERSION_PREFIX}/auth/forgot-password`,
        RESET_PASSWORD: `${API_VERSION_PREFIX}/auth/reset-password`,
        SET_LANGUAGE: `${API_VERSION_PREFIX}/auth/set-language`,
        USER_DATA: `${API_VERSION_PREFIX}/auth/user-data`,
        EVENTS: `${API_VERSION_PREFIX}/auth/events`,
        DEVICES: `${API_VERSION_PREFIX}/auth/devices`,
        DEVICES_REMOVE: `${API_VERSION_PREFIX}/auth/devices/remove`,
        ACTIVITY_PREFERENCE: `${API_VERSION_PREFIX}/auth/user/activity-preference`,
    },
    USER: {
        UPDATE_USERNAME: `${API_VERSION_PREFIX}/auth/user/username`,
        UPDATE_NAME: `${API_VERSION_PREFIX}/auth/user/name`,
        UPDATE_PASSWORD: `${API_VERSION_PREFIX}/auth/user/password`,
        UPDATE_TIMEZONE: `${API_VERSION_PREFIX}/auth/user/timezone`,
        UPDATE_COMMUNICATION_PREFERENCES: `${API_VERSION_PREFIX}/auth/user/communication-preferences`,
        UPDATE_DISPLAY_SETTINGS: `${API_VERSION_PREFIX}/auth/user/display-settings`,
        DELETE_ACCOUNT: `${API_VERSION_PREFIX}/auth/user/account`,
        VALIDATE_TOKEN: (token: string): string =>
            `${API_VERSION_PREFIX}/validate/${encodeURIComponent(token)}`,
        COMPLETE_VALIDATION: (token: string): string =>
            `${API_VERSION_PREFIX}/validate/${encodeURIComponent(token)}/complete`,
    },
    PAGES: {
        LIST: `${API_VERSION_PREFIX}/pages`,
        LIST_WITH_LANGUAGE: (languageId: number): string =>
            `${API_VERSION_PREFIX}/pages/language/${languageId}`,
        BY_KEYWORD: (keyword: string): string =>
            `${API_VERSION_PREFIX}/pages/by-keyword/${encodeURIComponent(keyword)}`,
        /**
         * Static resolve route (no query). Always pair with
         * {@link buildPagesResolveUrl} / {@link buildPagesResolvePath} so
         * `path`, `language_id`, and `preview` are encoded identically across
         * SSR, browser, and mobile.
         */
        RESOLVE_ROUTE: `${API_VERSION_PREFIX}/pages/resolve`,
    },
    NAVIGATION: {
        GET: `${API_VERSION_PREFIX}/navigation`,
        LAST_VISITED: `${API_VERSION_PREFIX}/navigation/last-visited`,
    },
    SEARCH: {
        CONTENT: `${API_VERSION_PREFIX}/search`,
        PAGES: `${API_VERSION_PREFIX}/search/pages`,
    },
    LANGUAGES: `${API_VERSION_PREFIX}/languages`,
    /** Public system texts of one audience in the request language; answers `ISystemTextsResponse` in the envelope. */
    TEXTS: (audience: TSystemTextAudience): string => `${API_VERSION_PREFIX}/texts/${audience}`,
    /**
     * Public mobile version info (F424). Answers `IClientVersionInfo` in the
     * envelope; a mobile request is still checked like every other.
     */
    CLIENT_VERSION: `${API_VERSION_PREFIX}/client-version`,
    FORMS: {
        SUBMIT: `${API_VERSION_PREFIX}/forms/submit`,
        UPDATE: `${API_VERSION_PREFIX}/forms/update`,
        DELETE: `${API_VERSION_PREFIX}/forms/delete`,
    },
    /**
     * Participants the signed-in person manages (contract C6). Permission
     * `form.on_behalf`. Used by the on-behalf picker and plugin host bridges.
     */
    USERS: {
        MANAGED: `${API_VERSION_PREFIX}/users/managed`,
    },
    /**
     * `entry-form-list` / `data-view` lists. A list never has its own create,
     * update or delete route: writes go through {@link ENDPOINTS.FORMS}. The
     * first paint reads `list_state` from the page payload; these routes serve
     * the interactions after it. Path segments are numeric ids, except the
     * action id and the field key, which are encoded. The record segment is
     * the record's public id and is encoded.
     */
    LISTS: {
        STATE: (sectionId: number): string => `${API_VERSION_PREFIX}/lists/${sectionId}/state`,
        /** CSV of the rows this visitor may see (`GET /lists/{section_id}/export`). */
        EXPORT: (sectionId: number): string => `${API_VERSION_PREFIX}/lists/${sectionId}/export`,
        QUICK_ACTION: (sectionId: number, recordId: string, actionId: string): string =>
            `${API_VERSION_PREFIX}/lists/${sectionId}/records/${encodeURIComponent(recordId)}/actions/${encodeURIComponent(actionId)}`,
        HISTORY: (sectionId: number, recordId: string): string =>
            `${API_VERSION_PREFIX}/lists/${sectionId}/records/${encodeURIComponent(recordId)}/history`,
        VERSION: (sectionId: number, recordId: string, version: number): string =>
            `${API_VERSION_PREFIX}/lists/${sectionId}/records/${encodeURIComponent(recordId)}/versions/${version}`,
        COMPARE: (sectionId: number, recordId: string): string =>
            `${API_VERSION_PREFIX}/lists/${sectionId}/records/${encodeURIComponent(recordId)}/compare`,
        RESTORE: (sectionId: number, recordId: string): string =>
            `${API_VERSION_PREFIX}/lists/${sectionId}/records/${encodeURIComponent(recordId)}/restore`,
        VERSION_FILE: (sectionId: number, recordId: string, version: number, fieldKey: string): string =>
            `${API_VERSION_PREFIX}/lists/${sectionId}/records/${encodeURIComponent(recordId)}/versions/${version}/files/${encodeURIComponent(fieldKey)}`,
        /** Current file of a record shown by a list / data-view (F165). */
        CURRENT_FILE: (sectionId: number, recordId: string, fieldKey: string): string =>
            `${API_VERSION_PREFIX}/lists/${sectionId}/records/${encodeURIComponent(recordId)}/files/${encodeURIComponent(fieldKey)}`,
    },
    /**
     * Admin data-browser record history (contract 6). Route permission
     * `admin.data.read`; the controller also requires table UPDATE.
     */
    ADMIN_DATA_HISTORY: {
        HISTORY: (tableName: string, recordId: number): string =>
            `${API_VERSION_PREFIX}/admin/data/tables/${encodeURIComponent(tableName)}/records/${recordId}/history`,
        VERSION: (tableName: string, recordId: number, version: number): string =>
            `${API_VERSION_PREFIX}/admin/data/tables/${encodeURIComponent(tableName)}/records/${recordId}/versions/${version}`,
        COMPARE: (tableName: string, recordId: number): string =>
            `${API_VERSION_PREFIX}/admin/data/tables/${encodeURIComponent(tableName)}/records/${recordId}/compare`,
        RESTORE: (tableName: string, recordId: number): string =>
            `${API_VERSION_PREFIX}/admin/data/tables/${encodeURIComponent(tableName)}/records/${recordId}/restore`,
        VERSION_FILE: (tableName: string, recordId: number, version: number, fieldKey: string): string =>
            `${API_VERSION_PREFIX}/admin/data/tables/${encodeURIComponent(tableName)}/records/${recordId}/versions/${version}/files/${encodeURIComponent(fieldKey)}`,
    },
    /**
     * Page edit lock (live sync, C9). Route permission `admin.page.update` plus
     * the update grant on the page. `LOCK` serves three methods: GET (status),
     * POST (acquire or renew) and DELETE (release); `TAKE_OVER` is POST only.
     * Every route answers an `IPageLockStatus`.
     */
    ADMIN_PAGE_LOCK: {
        LOCK: (pageId: number): string => `${API_VERSION_PREFIX}/admin/pages/${pageId}/lock`,
        TAKE_OVER: (pageId: number): string =>
            `${API_VERSION_PREFIX}/admin/pages/${pageId}/lock/take-over`,
    },
    /**
     * Participant timeline and test-clock (contracts C7, C11). Route permission
     * `admin.user.read` plus read on one of the user's groups.
     */
    ADMIN_USERS: {
        TIMELINE: (userId: number): string =>
            `${API_VERSION_PREFIX}/admin/users/${userId}/timeline`,
        TEST_CLOCK: (userId: number): string =>
            `${API_VERSION_PREFIX}/admin/users/${userId}/test-clock`,
    },
    /**
     * Actions admin API (contracts C5, C9–C10, C16–C19).
     */
    ADMIN_ACTIONS: {
        LIST: `${API_VERSION_PREFIX}/admin/actions`,
        BY_ID: (actionId: number): string => `${API_VERSION_PREFIX}/admin/actions/${actionId}`,
        PAUSE: (actionId: number): string => `${API_VERSION_PREFIX}/admin/actions/${actionId}/pause`,
        RESUME: (actionId: number): string => `${API_VERSION_PREFIX}/admin/actions/${actionId}/resume`,
        DRY_RUN: (actionId: number): string =>
            `${API_VERSION_PREFIX}/admin/actions/${actionId}/dry-run`,
        RESTORE: (actionId: number): string =>
            `${API_VERSION_PREFIX}/admin/actions/${actionId}/restore`,
        TRIGGER_LOGS: (actionId: number): string =>
            `${API_VERSION_PREFIX}/admin/actions/${actionId}/trigger-logs`,
    },
    /**
     * Scheduled jobs and delivery recovery (C5, C18).
     */
    ADMIN_SCHEDULED_JOBS: {
        LIST: `${API_VERSION_PREFIX}/admin/scheduled-jobs`,
        BY_ID: (jobId: number): string => `${API_VERSION_PREFIX}/admin/scheduled-jobs/${jobId}`,
        RESOLVE_DELIVERY: (jobId: number): string =>
            `${API_VERSION_PREFIX}/admin/scheduled-jobs/${jobId}/resolve-delivery`,
    },
    /**
     * Needs-attention list (C13).
     */
    ADMIN_ATTENTION: {
        LIST: `${API_VERSION_PREFIX}/admin/attention`,
        RESOLVE: (itemId: number): string =>
            `${API_VERSION_PREFIX}/admin/attention/${itemId}/resolve`,
    },
    /**
     * Exclude / include a record from analysis, and erase a table (C4, C12).
     */
    ADMIN_DATA_RECORDS: {
        EXCLUDE: (tableId: number, recordId: number): string =>
            `${API_VERSION_PREFIX}/admin/data/tables/${tableId}/records/${recordId}/exclude`,
        INCLUDE: (tableId: number, recordId: number): string =>
            `${API_VERSION_PREFIX}/admin/data/tables/${tableId}/records/${recordId}/include`,
        ERASE_TABLE: (tableId: number): string =>
            `${API_VERSION_PREFIX}/admin/data/tables/${tableId}/erase`,
    },
    /**
     * Translation workbench (task `2026-11-30-translation-fallback`, C3–C6, C11–C12).
     * Read routes: `admin.language.read`. Entries PUT / import apply: any one of
     * the item update rights, then checked per unit.
     */
    ADMIN_TRANSLATIONS: {
        /** GET list, PUT save (C3, C5). */
        ENTRIES: `${API_VERSION_PREFIX}/admin/translations/entries`,
        SUMMARY: `${API_VERSION_PREFIX}/admin/translations/summary`,
        UNPUBLISHED: `${API_VERSION_PREFIX}/admin/translations/unpublished`,
        EXPORT: `${API_VERSION_PREFIX}/admin/translations/export`,
        IMPORT_PREVIEW: `${API_VERSION_PREFIX}/admin/translations/import/preview`,
        IMPORT_APPLY: `${API_VERSION_PREFIX}/admin/translations/import/apply`,
    },
    /**
     * Menu item revision history (C7). Route permission `admin.navigation.read`.
     */
    ADMIN_NAVIGATION: {
        ITEM_HISTORY: (itemId: number): string =>
            `${API_VERSION_PREFIX}/admin/navigation/items/${itemId}/history`,
    },
    /**
     * A tapped push. The caller reports the job public id of the notification.
     */
    NOTIFICATIONS: {
        OPENED: `${API_VERSION_PREFIX}/notifications/opened`,
    },
    /** Participant activity ingest. */
    ACTIVITY: {
        EVENTS: `${API_VERSION_PREFIX}/activity/events`,
    },
    /**
     * Firebase push apps. Read: `admin.push.read`. Writes: `admin.push.update`.
     */
    ADMIN_PUSH: {
        APPS: `${API_VERSION_PREFIX}/admin/push/apps`,
        APP: (id: number): string => `${API_VERSION_PREFIX}/admin/push/apps/${id}`,
        RESTORE: (id: number): string => `${API_VERSION_PREFIX}/admin/push/apps/${id}/restore`,
        HISTORY: (id: number): string => `${API_VERSION_PREFIX}/admin/push/apps/${id}/history`,
    },
    /**
     * Activity settings, events and CSV export.
     * Read: `admin.activity.read`. Writes: `admin.activity.update`.
     */
    ADMIN_ACTIVITY: {
        SETTINGS: `${API_VERSION_PREFIX}/admin/activity/settings`,
        EVENTS: `${API_VERSION_PREFIX}/admin/activity/events`,
        EXPORT: `${API_VERSION_PREFIX}/admin/activity/export`,
    },
    /**
     * History of the journal kinds of 3h.3. Each answers the shape of
     * GET /admin/navigation/settings/history.
     */
    ADMIN_HISTORY: {
        LANGUAGE: (id: number): string => `${API_VERSION_PREFIX}/admin/languages/${id}/history`,
        CMS_APP: (id: number): string => `${API_VERSION_PREFIX}/admin/cms-apps/${id}/history`,
        USER: (userId: number): string => `${API_VERSION_PREFIX}/admin/users/${userId}/history`,
        DATA_TABLE: (tableId: number): string =>
            `${API_VERSION_PREFIX}/admin/data/tables/${tableId}/history`,
        DATA_COLUMN: (tableId: number, columnId: number): string =>
            `${API_VERSION_PREFIX}/admin/data/tables/${tableId}/columns/${columnId}/history`,
        SETTINGS_PAGE: (pageId: number): string =>
            `${API_VERSION_PREFIX}/admin/pages/${pageId}/settings-history`,
        ASSET_FOLDER: (folderId: number): string =>
            `${API_VERSION_PREFIX}/admin/asset-folders/${folderId}/history`,
        PLUGIN_SETTINGS: (pluginId: number): string =>
            `${API_VERSION_PREFIX}/admin/plugins/${pluginId}/settings/history`,
        SCHEDULER_SETTINGS: `${API_VERSION_PREFIX}/admin/scheduled-jobs/runner/settings/history`,
        ACTIVITY_SETTINGS: `${API_VERSION_PREFIX}/admin/activity/settings/history`,
        REGISTRATION_CODE: (id: number): string =>
            `${API_VERSION_PREFIX}/admin/registration-codes/${id}/history`,
        FIREBASE_APP: (id: number): string => `${API_VERSION_PREFIX}/admin/push/apps/${id}/history`,
    },
} as const;

/** Header on every response to a signed-in caller: the access stamp (live sync, C5). */
export const HEADER_ACL_STAMP = 'X-Acl-Stamp';

/** Request header `X-Page-View: 1`: the only page fetch per visit that counts as a view (C7, F135). */
export const HEADER_PAGE_VIEW = 'X-Page-View';

/** Draft-version header: sent with every page draft write, returned on page reads and writes (C8). */
export const HEADER_PAGE_VERSION = 'X-Page-Version';

/** Header set the backend reads to switch page-access mode + condition platform var. */
export const HEADER_CLIENT_TYPE = 'X-Client-Type';
export const CLIENT_TYPE_WEB = 'web';
export const CLIENT_TYPE_MOBILE = 'mobile';
export const CLIENT_TYPE_MOBILE_AND_WEB = 'mobile_and_web';

/**
 * Mobile app release version (`MAJOR.MINOR.PATCH` with optional `-prerelease`).
 * Sent on every mobile `/cms-api` request (F424).
 */
export const HEADER_CLIENT_VERSION = 'X-Client-Version';

/**
 * Soft-update hint on a mobile reply when the version is at or above the
 * minimum and below the recommended version (F424).
 */
export const HEADER_CLIENT_UPDATE = 'X-Client-Update';

export type TClientType =
    | typeof CLIENT_TYPE_WEB
    | typeof CLIENT_TYPE_MOBILE
    | typeof CLIENT_TYPE_MOBILE_AND_WEB;
