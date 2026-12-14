/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/
/**
 * Common API envelope returned by the Symfony backend's ApiResponseFormatter.
 *
 * Every answer that is not a success carries a stable code in `error` (`^[a-z][a-z0-9_]{0,63}$`) that clients branch
 * on and never show, and the text a person reads in `message`, in the caller's language for a visitor message
 * (decision "What does an error answer carry", F515).
 */

export interface IApiMeta {
    version: string;
    timestamp: string;
    /** The system text catalogue key of a keyed `message`; null for a fixed text or the HTTP reason phrase. */
    message_key?: string | null;
}

export type IMeta = IApiMeta;

export interface IBaseApiResponse<TData> {
    status: number;
    /** The text to show, in the caller's language. */
    message: string;
    /** A stable code; never shown. Null on a success. */
    error: null | string;
    error_type?: string;
    logged_in: boolean;
    meta: IApiMeta;
    data: TData;
}

export interface IApiError {
    status: number;
    /** The text to show, in the caller's language. */
    message: string;
    /** A stable code; never shown. */
    error: string;
    error_type?: string;
    logged_in?: boolean;
    meta?: IApiMeta;
    data?: unknown;
}
