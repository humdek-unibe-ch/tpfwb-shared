/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/
/**
 * Opaque public ids of people and records (D313). A public id is a lowercase
 * RFC 4122 UUID v4. Clients use {@link isPublicId} before they put one into a
 * path or a request body; the server is the authority.
 */

/** Anchored UUID v4 pattern of 3h.1. */
export const PUBLIC_ID_PATTERN =
    /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

/** True when `value` is a lowercase UUID v4 public id. */
export function isPublicId(value: string): boolean {
    return PUBLIC_ID_PATTERN.test(value);
}
