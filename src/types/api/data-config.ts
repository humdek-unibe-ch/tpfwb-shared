/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/
/**
 * Structured `data_config` entries and the admin data grid (3h.2, D322).
 *
 * One section property is a JSON list of {@link IDataConfigEntry}. A filter is
 * the list's group shape (`DataFilterJson`), never a filter text. The server
 * decides; clients draw.
 */
import type { IBaseApiResponse } from './envelope';

/** How many rows one entry reads. */
export type TDataConfigRetrieve = 'first' | 'last' | 'all' | 'all_as_array' | 'JSON';

/** Fixed-length look-back of a reader (`TimeRange::seconds`). */
export type TDataConfigTimeRange = 'last_hour' | 'last_day' | 'last_week' | 'last_month' | 'last_year';

/** Operators of a structured filter (`DataFilter::OPERATORS`). */
export type TDataFilterOperator =
    | 'eq'
    | 'neq'
    | 'gt'
    | 'gte'
    | 'lt'
    | 'lte'
    | 'between'
    | 'in'
    | 'not_in'
    | 'contains'
    | 'starts_with'
    | 'ends_with'
    | 'empty'
    | 'not_empty';

/** One comparison of a column (or row field) with a value. */
export interface IDataFilterCondition {
    column: string;
    operator: TDataFilterOperator;
    value?: unknown;
    type?: string;
}

/** A group of conditions, or of nested groups. At most 15 nodes and depth 3. */
export interface IDataFilterGroup {
    mode: 'and' | 'or';
    children: Array<IDataFilterGroup | IDataFilterCondition>;
}

/** One sort key of an entry. `record_id` is still a sort column; it is not shown as a number. */
export interface IDataConfigSort {
    column: string;
    direction: 'asc' | 'desc';
}

/** A field of an entry: which column, and the holder the section uses. */
export interface IDataConfigField {
    table_name?: string;
    field_name?: string;
    field_holder?: string;
    not_found_text?: string;
}

/** Rename a column before it is offered as a field. */
export interface IDataConfigMapField {
    field_name: string;
    field_new_name: string;
}

/**
 * One `data_config` entry. Required `limit` and `sort` for `all`,
 * `all_as_array` and `JSON` are enforced by the server.
 */
export interface IDataConfigEntry {
    scope: string;
    table: number | string;
    retrieve?: TDataConfigRetrieve;
    current_user?: boolean;
    filter?: IDataFilterGroup | null;
    time_range?: TDataConfigTimeRange | null;
    sort?: IDataConfigSort[];
    limit?: number;
    all_fields?: boolean;
    fields?: IDataConfigField[];
    map_fields?: IDataConfigMapField[];
}

/**
 * POST /admin/data/query-preview. A string `filter` is refused by the server
 * (`400 data_config_filter_text`); the type names the group only.
 */
export interface IQueryPreviewRequest {
    table: number;
    filter?: IDataFilterGroup | null;
    time_range?: TDataConfigTimeRange | null;
    sort?: IDataConfigSort[] | null;
    limit?: number;
    current_user?: boolean;
    retrieve?: TDataConfigRetrieve;
    section_id?: number;
    route_params?: Record<string, string>;
    route_requirements?: Record<string, string>;
}

/** Answer of the query preview, as the schema of `responses/admin/data_query_preview.json`. */
export interface IQueryPreviewData {
    data_table: { id: number; name: string; displayName: string | null } | null;
    columns: Array<{ fieldKey: string | null; displayName: string | null; standard: boolean }>;
    route_params: Record<string, string>;
    route_requirements: Record<string, string>;
    raw_filter: string;
    prepared_filter: string;
    selected_columns: string;
    own_entries_only: boolean;
    language_id: number;
    timezone_code: string;
    errors: string[];
    warnings: string[];
    stored_procedure: { name: string; call: string; parameters: Record<string, unknown> };
    sql_shape: string;
    /** The records the page would read first, at most 25; null when a value is missing. */
    rows: Array<Record<string, string | null>> | null;
}

export type IQueryPreviewResponse = IBaseApiResponse<IQueryPreviewData>;

/** Query of GET /admin/data besides today's keys. */
export interface IAdminDataRowsQuery {
    page?: number;
    page_size?: number;
    sort?: string;
    direction?: 'asc' | 'desc';
    /** URL-encoded JSON group. */
    filter?: string;
}

/** One admin grid row. Admin routes keep integer `record_id`; `public_id` is added. */
export interface IAdminDataRow {
    record_id: number;
    public_id: string;
    [column: string]: unknown;
}

export interface IAdminDataPagination {
    page: number;
    page_size: number;
    total: number;
}

/** GET /admin/data: one server page of rows. */
export interface IAdminDataRowsData {
    rows: IAdminDataRow[];
    optionLabelMaps: Record<string, Record<string, string>>;
    pagination: IAdminDataPagination;
}

export type IAdminDataRowsResponse = IBaseApiResponse<IAdminDataRowsData>;
