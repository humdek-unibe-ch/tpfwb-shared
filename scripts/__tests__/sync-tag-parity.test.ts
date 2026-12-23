/*
 * SPDX-FileCopyrightText: 2026 Humdek, University of Bern
 * SPDX-License-Identifier: MPL-2.0
 */

import { describe, expect, it } from 'vitest';
import { checkSyncTagParity } from '../sync-tag-parity.mjs';

describe('checkSyncTagParity', () => {
    it('equal', () => {
        const body = '^(acl|attention)$';
        const php = `public const PATTERN = '/${body}/';`;
        const ts = `export const SYNC_TAG_PATTERN =\n    /${body}/;`;
        expect(checkSyncTagParity(php, ts)).toEqual([]);
    });

    it('different', () => {
        const php = "public const PATTERN = '/^(acl)$/';";
        const ts = 'export const SYNC_TAG_PATTERN =\n    /^(acl|attention)$/;';
        const problems = checkSyncTagParity(php, ts);
        expect(problems).toHaveLength(1);
        expect(problems[0]).toContain('differ');
    });
});
