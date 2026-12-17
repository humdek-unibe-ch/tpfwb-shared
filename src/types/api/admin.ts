/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/
/**
 * Admin payloads this release changed: CMS preferences, groups and users.
 * Admin routes keep integer ids; people and records also carry `public_id`.
 */
import type { IBaseApiResponse } from './envelope';

export interface ICmsPreferences {
    id: number;
    default_language_id: number | null;
    default_language: { id: number; locale: string; language: string } | null;
    anonymous_users: number;
    default_timezone: string;
    request_log_retention_days: number;
}

export type ICmsPreferencesResponse = IBaseApiResponse<ICmsPreferences>;

export interface IAdminGroupUser {
    id: number;
    email: string;
    name?: string | null;
}

export interface IAdminGroupAcl {
    page_id: number;
    page_keyword: string;
    page_url: string | null;
    acl_select: boolean;
}

export interface IAdminGroup {
    id: number;
    name: string;
    description: string;
    requires_2fa: boolean;
    add_to_new_pages: boolean;
    track_activity: boolean;
    users_count: number;
    users: IAdminGroupUser[];
    acls: IAdminGroupAcl[];
}

export interface IAdminGroupListItem {
    id: number;
    name: string;
    description: string;
    requires_2fa: boolean;
    add_to_new_pages: boolean;
    track_activity: boolean;
    users_count: number;
    can_update: boolean;
    can_delete: boolean;
}

export interface IAdminUser {
    id: number;
    email: string;
    public_id?: string;
    name?: string | null;
    user_name?: string | null;
    created_at?: string | null;
    activated_at?: string | null;
    last_login?: string | null;
}

export interface IAdminUsersList {
    users: IAdminUser[];
    pagination: {
        page: number;
        pageSize: number;
        totalCount: number;
        totalPages: number;
        hasNext: boolean;
        hasPrevious: boolean;
    };
}
