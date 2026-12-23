/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/
import type { IBaseApiResponse } from './envelope';

/**
 * One participant the caller manages (`GET /users/managed`, contract C6).
 * Labels only: never an e-mail or a code.
 */
export interface IManagedUserItem {
    /** The participant's public id. */
    id: string;
    label: string;
}

/** Query for `GET /users/managed`. */
export interface IManagedUsersQuery {
    search?: string;
    page?: number;
    /** At most 50. */
    page_size?: number;
    group_ids?: number[];
}

export interface IManagedUsersData {
    items: IManagedUserItem[];
    total: number;
    page: number;
    page_size: number;
}

export type IManagedUsersResponse = IBaseApiResponse<IManagedUsersData>;
