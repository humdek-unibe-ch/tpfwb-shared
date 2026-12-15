/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/

/**
 * Sync-tag pattern parity between `@tpfwb/shared` SYNC_TAG_PATTERN and the
 * backend `SyncTag::PATTERN` (`src/Service/Sync/SyncTag.php`).
 *
 * The client must accept every tag the server can send (rule 1.5). A new
 * constant on the PHP side without the same alternative in the TypeScript
 * pattern is drift.
 */

/**
 * Extract the pattern body between `PATTERN = '/` and `/'` from SyncTag.php.
 *
 * @param {string} phpSource
 * @returns {string | null}
 */
export function extractPhpSyncTagPattern(phpSource) {
    const match = /PATTERN\s*=\s*'\/(.*?)\/'/.exec(phpSource);
    return match ? match[1] : null;
}

/**
 * Extract the pattern body between `/` and `/;` after `SYNC_TAG_PATTERN =`.
 *
 * @param {string} tsSource
 * @returns {string | null}
 */
export function extractTsSyncTagPattern(tsSource) {
    const match = /SYNC_TAG_PATTERN\s*=\s*\/(.*?)\/;/.exec(tsSource);
    return match ? match[1] : null;
}

/**
 * Compare the two pattern bodies.
 *
 * @param {string} phpSource
 * @param {string} tsSource
 * @returns {string[]} problems (empty when equal)
 */
export function checkSyncTagParity(phpSource, tsSource) {
    const phpPattern = extractPhpSyncTagPattern(phpSource);
    const tsPattern = extractTsSyncTagPattern(tsSource);
    if (phpPattern === null) {
        return ['sync tag pattern not found in SyncTag.php'];
    }
    if (tsPattern === null) {
        return ['sync tag pattern not found in src/sync/types.ts'];
    }
    if (phpPattern !== tsPattern) {
        return [
            `sync tag patterns differ: PHP "${phpPattern}" vs TS "${tsPattern}"`,
        ];
    }
    return [];
}
