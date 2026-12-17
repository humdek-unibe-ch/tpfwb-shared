/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/
import type { IBaseApiResponse } from './envelope';
import type { TRevisionActorKind } from './revisions';

/** Event kinds of `GET /admin/users/{id}/timeline` (contract C7 + C12). */
export type TTimelineEventKind =
    | 'record_saved'
    | 'record_deleted'
    | 'record_restored'
    | 'record_excluded'
    | 'record_included'
    | 'job_planned'
    | 'job_sent'
    | 'job_failed'
    | 'job_skipped'
    | 'job_cancelled'
    | 'job_converted'
    | 'trigger_skipped'
    | 'group_joined'
    | 'group_left'
    | 'role_added'
    | 'role_removed'
    | 'activity';

export interface ITimelineActor {
    user_id: number | null;
    label: string | null;
    kind: TRevisionActorKind;
}

export interface ITimelineEventRefs {
    record_ref?: string;
    action_ref?: string;
    action_id?: number;
    job_id?: number;
    trigger_log_id?: number;
    membership_ref?: string;
    table_id?: number;
    group_id?: number;
    role_id?: number;
}

export interface ITimelineEventLinks {
    caused_by?: string;
    causes?: string[];
}

/**
 * One timeline line. When `visible` is false the title is neutral and
 * `detail` is null (C7).
 */
export interface ITimelineEvent {
    id: string;
    /** ISO 8601 UTC. */
    at: string;
    kind: TTimelineEventKind;
    actor: ITimelineActor;
    refs: ITimelineEventRefs;
    title: string;
    detail: Record<string, unknown> | null;
    links: ITimelineEventLinks;
    visible: boolean;
}

export interface ITimelineSubject {
    user_id: number;
    label: string;
    is_test: boolean;
    test_clock_offset_seconds: number;
}

export interface IUserTimelineData {
    subject: ITimelineSubject;
    events: ITimelineEvent[];
    next_cursor: string | null;
}

export type IUserTimelineResponse = IBaseApiResponse<IUserTimelineData>;

/**
 * Query string of `GET /admin/users/{id}/timeline` (C7). Every key is optional.
 * - `from` / `to`: a date (the whole day) or a UTC date and time; both ends are included.
 * - `kinds`: a comma-separated list of {@link TTimelineEventKind}.
 * - `cursor`: the `next_cursor` of the previous page; keep the same filters when you send it.
 * - `limit`: 1 to 200 (the server default is 50).
 * - `action_id`: only the job and trigger events of this action (any version); the pages and
 *   `next_cursor` follow the filtered list. An action the caller may not view gives an empty page.
 */
export interface IUserTimelineQuery {
    from?: string;
    to?: string;
    kinds?: string;
    cursor?: string;
    limit?: number;
    action_id?: number;
}

/** Body of `POST /admin/users/{id}/test-clock` (C11). */
export interface ITestClockRequest {
    advance?: string;
    reset?: true;
}

export interface ITestClockData {
    user_id: number;
    is_test: boolean;
    test_clock_offset_seconds: number;
}

export type ITestClockResponse = IBaseApiResponse<ITestClockData>;
