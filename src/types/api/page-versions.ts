/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/
/**
 * Admin page version comparison (`GET /admin/pages/{id}/versions/compare`).
 * Mirrors `responses/admin/page_versions_comparison.json`.
 */

export interface IPageFieldInfo {
    title: string | null;
    type: string | null;
    translatable: boolean;
}

/** Style name → field name → editor info. */
export type TPageFieldInfo = Record<string, Record<string, IPageFieldInfo>>;

export interface IComparedPageVersion {
    id: number;
    version_number: number;
    version_name: string | null;
    created_at: string;
    page_json?: unknown;
}

export interface IVersionComparisonResponse {
    version1?: IComparedPageVersion;
    version2?: IComparedPageVersion;
    published_version?: { id: number; version_number: number; page_json?: unknown };
    draft?: { id_pages: number; page_json?: unknown };
    field_info?: TPageFieldInfo;
    diff: string | Record<string, unknown>;
    format: 'unified' | 'side_by_side' | 'json_patch' | 'summary';
}
