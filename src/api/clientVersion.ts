/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/

/**
 * Mobile app version check contract (F424).
 *
 * The backend refuses a too-old (or missing/malformed) mobile version with
 * HTTP 426 and envelope `error: "client_update_required"`. When the version is
 * merely below the recommended floor, replies carry `X-Client-Update: available`.
 * Clients draw from these answers; they never decide the floor themselves.
 *
 * Screen and hint labels live on the `tpfwb-mobile-config` settings page and travel
 * in `texts` (426 body and `GET /client-version`).
 */

/** Envelope `error` when the mobile app must update before the API will answer. */
export const CLIENT_UPDATE_REQUIRED_ERROR = 'client_update_required';

/** Value of `X-Client-Update` when a soft update is available. */
export const CLIENT_UPDATE_AVAILABLE = 'available';

/**
 * All user-visible strings for the update-required screen and the update hint.
 * Keys match the `mobile_*` fields of `tpfwb-mobile-config` without the prefix.
 * All keys required; none nullable.
 */
export interface IClientUpdateTexts {
    update_required_title: string;
    update_required_text: string;
    update_required_checking: string;
    update_required_store_button: string;
    update_required_try_again_button: string;
    update_available_title: string;
    update_available_text: string;
    update_available_store_button: string;
    update_available_dismiss_button: string;
}

/**
 * Version floors and the nine mobile-app texts the server sends with a
 * 426 and on `GET /client-version`. All keys required; none nullable.
 */
export interface IClientVersionInfo {
    minimum_version: string;
    recommended_version: string;
    texts: IClientUpdateTexts;
}

const CLIENT_UPDATE_TEXT_KEYS = [
    'update_required_title',
    'update_required_text',
    'update_required_checking',
    'update_required_store_button',
    'update_required_try_again_button',
    'update_available_title',
    'update_available_text',
    'update_available_store_button',
    'update_available_dismiss_button',
] as const satisfies ReadonlyArray<keyof IClientUpdateTexts>;

interface IClientUpdateErrorShape {
    response?: {
        status?: number;
        data?: {
            error?: unknown;
            data?: unknown;
        } | null;
    };
}

function isCompleteClientUpdateTexts(value: unknown): value is IClientUpdateTexts {
    if (value === null || typeof value !== 'object' || Array.isArray(value)) {
        return false;
    }
    const record = value as Record<string, unknown>;
    return CLIENT_UPDATE_TEXT_KEYS.every((key) => typeof record[key] === 'string');
}

function isCompleteClientVersionInfo(value: unknown): value is IClientVersionInfo {
    if (value === null || typeof value !== 'object' || Array.isArray(value)) {
        return false;
    }
    const record = value as Record<string, unknown>;
    return (
        typeof record.minimum_version === 'string'
        && typeof record.recommended_version === 'string'
        && isCompleteClientUpdateTexts(record.texts)
    );
}

/**
 * Returns the `IClientVersionInfo` from a 426 `client_update_required`
 * axios-style error, else `null`. Incomplete or non-object data is null.
 */
export function getClientUpdateRequired(error: unknown): IClientVersionInfo | null {
    const response = (error as IClientUpdateErrorShape | null | undefined)?.response;
    if (response?.status !== 426) {
        return null;
    }
    if (response.data?.error !== CLIENT_UPDATE_REQUIRED_ERROR) {
        return null;
    }
    const data = response.data?.data;
    return isCompleteClientVersionInfo(data) ? data : null;
}
