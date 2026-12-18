/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/
/**
 * Participant activity (3h.6, D321). Clients send events only while `tracked`
 * and `track` are true; the server checks every layer again.
 */
import type { IBaseApiResponse } from './envelope';
import type { IUserActivity } from '../auth';

export type TActivityKind = 'page_view' | 'click';
export type TActivityClientType = 'web' | 'mobile';
export type TActivityAudience = 'all_users' | 'tracked_groups';
export type TActivityPersonalChoice = 'none' | 'opt_in' | 'opt_out';
export type TActivityPagesMode = 'all_except' | 'only_selected';

/** One event of POST /activity/events. `session_id` belongs to the event. */
export interface IActivityEventInput {
    client_event_id: string;
    session_id: string;
    kind: TActivityKind;
    page_id: number;
    page_ref: string;
    section_id?: number;
    started_at: string;
    ended_at?: string | null;
    visible_ms?: number;
    job?: string;
}

/** POST /activity/events — 1 to 100 events. */
export interface IActivityEventsRequest {
    events: IActivityEventInput[];
}

export interface IActivityEventsData {
    accepted: number;
    dropped: number;
}

export type IActivityEventsResponse = IBaseApiResponse<IActivityEventsData>;

/** PUT /auth/user/activity-preference */
export interface IActivityPreferenceRequest {
    share: boolean;
}

export type IActivityPreferenceResponse = IBaseApiResponse<IUserActivity>;

/** One content page on the admin setup screen. */
export interface IActivitySetupPage {
    id: number;
    keyword: string;
    title: string;
    tracked: boolean;
}

/** GET /admin/activity/settings */
export interface IActivitySettings {
    activity_enabled: boolean;
    activity_track_page_time: boolean;
    activity_track_clicks: boolean;
    activity_audience: TActivityAudience;
    activity_personal_choice: TActivityPersonalChoice;
    activity_pages_mode: TActivityPagesMode;
    activity_pages: number[];
    activity_retention_days: number;
    pages: IActivitySetupPage[];
}

/** PUT /admin/activity/settings — any subset of the eight settings. */
export interface IActivitySettingsUpdateRequest {
    activity_enabled?: boolean | 0 | 1;
    activity_track_page_time?: boolean | 0 | 1;
    activity_track_clicks?: boolean | 0 | 1;
    activity_audience?: TActivityAudience;
    activity_personal_choice?: TActivityPersonalChoice;
    activity_pages_mode?: TActivityPagesMode;
    activity_pages?: number[];
    activity_retention_days?: number;
}

export type IActivitySettingsResponse = IBaseApiResponse<IActivitySettings>;

/** One row of GET /admin/activity/events */
export interface IAdminActivityEvent {
    id: number;
    user: { id: number; public_id: string; label: string };
    kind: TActivityKind;
    client_type: TActivityClientType;
    client_version: string | null;
    page: { id: number; keyword: string };
    page_ref: string;
    section_id: number | null;
    started_at: string;
    ended_at: string | null;
    visible_ms: number | null;
    job_id: number | null;
}

export interface IAdminActivityEventsQuery {
    user_id?: number;
    group_id?: number;
    page_id?: number;
    kind?: TActivityKind;
    from?: string;
    to?: string;
    client_type?: TActivityClientType;
    include_test?: 0 | 1;
    page?: number;
    page_size?: number;
}

export interface IAdminActivityEventsData {
    events: IAdminActivityEvent[];
    pagination: { page: number; pageSize: number; totalCount: number; totalPages: number; hasNext: boolean; hasPrevious: boolean };
}

export type IAdminActivityEventsResponse = IBaseApiResponse<IAdminActivityEventsData>;

/** Page payload activity block, next to `sync`. */
export interface IPageActivity {
    track: boolean;
    page_ref: string;
}
