/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/

/**
 * Translation workbench contracts (task `2026-11-30-translation-fallback`, C2–C13).
 * Field names are snake_case wire names from the admin API.
 */

/**
 * Kind of a translation unit (C2), equal to the backend `TranslationKind::ALL`. `section` is a text of a section (one
 * unit however many pages show the section), `navigation_settings` the logo alt, `global` a global value, `system` a
 * system text, `resource` a text of a plugin item (task `2026-12-04-text-store`). The unit id is opaque: never parse it.
 */
export type TTranslationKind =
    | 'action'
    | 'asset'
    | 'global'
    | 'navigation_item'
    | 'navigation_settings'
    | 'page'
    | 'record'
    | 'resource'
    | 'section'
    | 'system';

/**
 * How the unit's value is stored (K1a, redesign fix 1). Decided by the server;
 * the screen draws from it. Same three values as C3, new meaning:
 * - `html`: page/section fields whose item editor is RichTextField or
 *   TextInputWithMentions (mirrors `FieldRenderer`: `textarea` except name
 *   `name`; `text` and `markdown-inline` except plain identifier names);
 *   action subject and body. Tag tokens on export/import.
 * - `markdown`: field type `markdown`. No tag tokens; byte-transparent text.
 * - `text`: everything else — plain identifier names, `email` and other plain
 *   inputs, `code` (Monaco source), menu, record and global value units. No
 *   tag tokens; byte-transparent text.
 */
export type TTranslationFormat = 'text' | 'markdown' | 'html';

/** Choice when an action save or import touches queued jobs (C5, C12). */
export type TQueuedJobsChoice = 'apply_text' | 'keep' | 'cancel';

/** Refusal reason on a save or import line (C5, C12, K3). */
export type TTranslationRefusalReason =
    | 'no_right'
    | 'not_found'
    | 'page_locked'
    | 'source_changed'
    | 'target_changed'
    | 'stale_version'
    | 'invalid_value'
    | 'queued_jobs_choice_required'
    | 'tags_mismatch'
    | 'variables_mismatch';

/**
 * Where the `{{` variables of a translation unit come from (K1).
 * Matches `GET /admin/interpolation/variables?context=&id=`.
 */
export type TTranslationVariablesContext = 'section' | 'page' | 'action' | 'global';

/**
 * Variables endpoint reference for one unit (K1).
 * `id` is the section id (`section`), the page id (`page`), the action's
 * source data table id (`action`, or null when it has none), and null for
 * `global`. Null on the entry itself means the unit has no variables
 * (menu and record units).
 */
export interface ITranslationVariablesRef {
    context: TTranslationVariablesContext;
    id: number | null;
}

/** Another person holding a page edit lock (C3, C6). */
export interface ITranslationLockedBy {
    user_id: number;
    name: string;
}

/**
 * One translation unit in one language (C3, K1, K1a).
 * `source_hash` / `target_hash` are lowercase hex SHA-256 of the exact stored
 * UTF-8 value; `""` when the value is missing.
 *
 * `format` is the storage kind (K1a): how the value is stored and how
 * export/import handle tags — see `TTranslationFormat`. The server decides;
 * the screen draws from it (`text` → plain input, `markdown` → Monaco,
 * `html` → mention or rich editor by `field_type`, `code` → Monaco).
 * `field_type` is the editor type (CMS field type name for page/section units,
 * `textarea` for an action key ending `.body` else `text`, and `text` for
 * global, menu and record units). `field_name` is the field name for page and
 * section units, the variable name for global units, null otherwise.
 * `variables` names the interpolation context for `{{` autocomplete, or null
 * when the unit has none (menu and record).
 */
export interface ITranslationEntry {
    unit_id: string;
    kind: TTranslationKind;
    item_id: number;
    item_label: string;
    context: string;
    /** Storage kind (K1a): `html` | `markdown` | `text`. See `TTranslationFormat`. */
    format: TTranslationFormat;
    /** Editor type (CMS field type or kind default). See K1. */
    field_type: string;
    /** Field or variable name; null for action, menu and record units. */
    field_name: string | null;
    /** Interpolation variables source; null for menu and record units. */
    variables: ITranslationVariablesRef | null;
    source: string | null;
    source_hash: string;
    target: string | null;
    target_hash: string;
    missing: boolean;
    can_update: boolean;
    /**
     * The page the unit is listed under: the page itself for a `page` unit, the lowest page the caller may read that
     * shows the section for a `section` unit; null for the other kinds.
     */
    page_id: number | null;
    /**
     * `section` units: the pages that show the section and that the caller may update, lowest first. A save goes
     * through one of them (`ITranslationSaveEntry.context_page_id`). Empty for the other kinds.
     */
    context_page_ids: number[];
    locked_by: ITranslationLockedBy | null;
    /** Record version for `record` units; null otherwise. */
    expected_version: number | null;
}

/** Query of `GET /admin/translations/entries` (C3). */
export interface ITranslationEntriesQuery {
    language_id: number;
    kind?: TTranslationKind;
    /** Default on the server is `missing`. */
    status?: 'missing' | 'all';
    /** Case-insensitive substring of source, target or item label (2–100 chars). */
    q?: string;
    page?: number;
    per_page?: number;
}

/** Data of `GET /admin/translations/entries` (C3). */
export interface ITranslationEntriesResponse {
    language_id: number;
    source_language_id: number;
    total: number;
    page: number;
    per_page: number;
    entries: ITranslationEntry[];
}

/** Counts for one kind inside a summary language (C4). */
export interface ITranslationSummaryKindCount {
    kind: TTranslationKind;
    missing: number;
    total: number;
}

/** One real language (not the effective default) in the summary (C4). */
export interface ITranslationSummaryLanguage {
    language_id: number;
    locale: string;
    language: string;
    kinds: ITranslationSummaryKindCount[];
}

/** Data of `GET /admin/translations/summary` (C4). */
export interface ITranslationSummary {
    default_language_id: number;
    languages: ITranslationSummaryLanguage[];
}

/** One entry in a save request body (C5). */
export interface ITranslationSaveEntry {
    unit_id: string;
    value: string;
    source_hash: string;
    seen_target_hash: string;
    expected_version: number | null;
    /**
     * `section` units: the page the write goes through, one of `ITranslationEntry.context_page_ids`; its edit lock
     * and draft version are checked and its draft version is raised. Left out, the server takes the first page the
     * caller may update.
     */
    context_page_id?: number | null;
}

/** Body of `PUT /admin/translations/entries` (C5). */
export interface ITranslationSaveRequest {
    language_id: number;
    /** Required when an entry changes an action that has queued jobs. */
    queued_jobs?: TQueuedJobsChoice;
    entries: ITranslationSaveEntry[];
}

/** Per-entry result of a save or import apply (C5, C12). */
export interface ITranslationSaveResult {
    unit_id: string;
    status: 'saved' | 'unchanged' | 'refused';
    reason?: TTranslationRefusalReason;
}

/** Action that needs a queued-jobs choice before its units can be written (C5). */
export interface ITranslationActionWithQueuedJobs {
    action_id: number;
    name: string;
    queued: number;
}

/** Data of `PUT /admin/translations/entries` and import apply (C5, C12). */
export interface ITranslationSaveResponse {
    saved: number;
    unchanged: number;
    refused: number;
    results: ITranslationSaveResult[];
    actions_with_queued_jobs: ITranslationActionWithQueuedJobs[];
}

/** One page whose draft translatable text differs from the live copy (C6). */
export interface ITranslationUnpublishedPage {
    page_id: number;
    keyword: string;
    title: string;
    languages: number[];
    changed_units: number;
    can_publish: boolean;
    locked_by: ITranslationLockedBy | null;
}

/** Data of `GET /admin/translations/unpublished` (C6). */
export interface ITranslationUnpublishedResponse {
    pages: ITranslationUnpublishedPage[];
}

/** Status of one import preview line (C12). */
export type TTranslationImportLineStatus =
    | 'new'
    | 'changed'
    | 'unchanged'
    | 'source_changed'
    | 'target_changed'
    | 'refused';

/** One line of an import preview (C12). */
export interface ITranslationImportLine {
    unit_id: string;
    status: TTranslationImportLineStatus;
    reason: TTranslationRefusalReason | 'invalid_language' | null;
    item_label: string;
    context: string;
    current_target: string | null;
    new_target: string | null;
}

/** Data of `POST /admin/translations/import/preview` (C12). */
export interface ITranslationImportPreview {
    language_id: number;
    format: 'xliff' | 'csv';
    counts: {
        new: number;
        changed: number;
        unchanged: number;
        source_changed: number;
        target_changed: number;
        refused: number;
    };
    lines: ITranslationImportLine[];
    lines_truncated: boolean;
    actions_with_queued_jobs: ITranslationActionWithQueuedJobs[];
}
