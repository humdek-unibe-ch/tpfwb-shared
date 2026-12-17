/*
 * SPDX-FileCopyrightText: 2026 Humdek, University of Bern
 * SPDX-License-Identifier: MPL-2.0
 */

import { describe, expect, it } from 'vitest';
import { isPublicId } from '../publicId';

describe('isPublicId', () => {
    it('accepts a lowercase UUID v4', () => {
        expect(isPublicId('3f2b8c1e-9d4a-4b7e-8f21-0c6d5a4e3b19')).toBe(true);
    });

    it('refuses a counting number written as a string', () => {
        expect(isPublicId('12')).toBe(false);
    });

    it('refuses a UUID that is not version 4', () => {
        expect(isPublicId('3f2b8c1e-9d4a-1b7e-8f21-0c6d5a4e3b19')).toBe(false);
    });
});
