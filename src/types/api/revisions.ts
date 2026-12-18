/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/
import type { IBaseApiResponse } from './envelope';

/**
 * Who wrote a revision (journal header `actor_kind`, contract C2).
 * Independent of CMS impersonation (`impersonated_by`): an on-behalf write
 * during impersonation has all three people.
 */
export type TRevisionActorKind = 'user' | 'visitor' | 'system' | 'job' | 'on_behalf';

/**
 * Door of a record write (`source` on record history). Includes `plugin`
 * (a plugin wrote through the host writer) and `translation` (Translations
 * screen / import; fires no table actions).
 */
export type TDataRevisionSource =
    | 'form'
    | 'admin'
    | 'quick_action'
    | 'job'
    | 'import'
    | 'system'
    | 'plugin'
    | 'translation';

/**
 * Kinds of the revision journal that have a plain history list (contract C2 /
 * C7 of the translation workbench). Records have their own viewer; pages have
 * the page versions screen.
 */
export type TRevisionHistoryKind =
    | 'group'
    | 'role'
    | 'asset'
    | 'page_access'
    | 'membership'
    | 'action'
    | 'navigation_item'
    /** The order and structure of one menu (`GET /admin/navigation/menus/{menu_key}/history`). */
    | 'navigation_menu'
    /** The navigation settings, logo alt included (`GET /admin/navigation/settings/history`). */
    | 'navigation_settings'
    /** The global values (`GET /admin/texts/global/history`). */
    | 'global_values'
    /** The overrides of the system texts (`GET /admin/texts/system/history`). */
    | 'system_texts'
    | 'language'
    | 'cms_app'
    | 'user'
    | 'data_table'
    | 'data_column'
    | 'settings_page'
    | 'asset_folder'
    | 'plugin_settings'
    | 'scheduler_settings'
    /** the settings page of participant activity; its route needs only admin.activity.read */
    | 'activity_settings'
    | 'registration_code'
    | 'firebase_app';

/** Journal kinds of a plain history list. Same union as {@link TRevisionHistoryKind}. */
export type TRevisionKind = TRevisionHistoryKind;

/** Operations a record revision may name (C2 + C12). */
export type TDataRevisionOperation =
    | 'create'
    | 'update'
    | 'delete'
    | 'restore'
    | 'baseline'
    | 'exclude'
    | 'include';

export interface IRevisionActorRef {
    id: number;
    name: string | null;
}

/**
 * Header of one journal revision (admin revision history of groups, roles,
 * assets, page access, memberships; also the shape record history extends).
 * Mirrors `responses/admin/revision_history.json`.
 */
export interface IRevisionHistoryItem {
    version: number;
    /** UTC, ISO 8601. */
    created_at: string;
    operation: string;
    /** Door lookup code of the change. */
    source: string;
    actor_kind: TRevisionActorKind;
    actor?: IRevisionActorRef | null;
    impersonated_by?: IRevisionActorRef | null;
    job_id?: number | null;
    restored_from_version?: number | null;
    changed_fields: number;
    is_checkpoint: boolean;
    content_ref?: string | null;
    /** Page version at submit (`page:<id>@v<n>` or `@draft`), contract C15. */
    page_ref?: string | null;
    membership_ref?: string | null;
    random_seed?: string | null;
    label?: string | null;
    published_at?: string | null;
    hidden_at?: string | null;
}

export interface IRevisionHistoryData {
    /** Newest first. */
    items: IRevisionHistoryItem[];
    total: number;
    page: number;
    page_size: number;
    /** Newest version of the item (0 when it has no revision yet). */
    current_version: number;
}

export type IRevisionHistoryResponse = IBaseApiResponse<IRevisionHistoryData>;

/** Answer of a mark-deleted restore that returns no item body (C3). */
export interface IAdminRestoredData {
    restored: true;
}

export type IAdminRestoredResponse = IBaseApiResponse<IAdminRestoredData>;

/** Exclude / include a record from analysis (C12). */
export interface IExcludeDataRecordRequest {
    reason: string;
}

export interface IRecordExclusionData {
    table_id: number;
    record_id: number;
    version: number;
    excluded: boolean;
    excluded_at: string | null;
    excluded_reason: string | null;
}

export type IRecordExclusionResponse = IBaseApiResponse<IRecordExclusionData>;

/** Plugin item version a published page bound at publish (C15). */
export interface IPageBoundItem {
    section_id: number;
    field: string;
    /** `res:<type>:<id>@v<n>`, or null when the item has no version yet. */
    ref: string | null;
}

/** Asset version a published page showed (C15 companion of bound_items). */
export interface IPageBoundAsset {
    uuid: string;
    ref: string;
}

/**
 * Snapshot parts of a published page version: the page tree plus what it
 * bound. Used by page history / compare consumers.
 */
export interface IPageVersionSnapshotParts {
    bound_items: IPageBoundItem[];
    bound_assets?: IPageBoundAsset[];
}
