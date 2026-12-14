/*
 * SPDX-FileCopyrightText: 2026 Humdek, University of Bern
 * SPDX-License-Identifier: MPL-2.0
 */

import { describe, expect, it } from 'vitest';
import { resolveSystemText } from '../resolveSystemText';

describe('resolveSystemText', () => {
    const texts = { 'web.form_list.add': 'Eintrag hinzufügen' };

    it('takes the server text', () => {
        expect(resolveSystemText(texts, 'web.form_list.add')).toBe('Eintrag hinzufügen');
    });

    it('falls back to the default', () => {
        expect(resolveSystemText(null, 'web.form_list.add')).toBe('Add entry');
        expect(resolveSystemText(undefined, 'web.form_list.add')).toBe('Add entry');
        expect(resolveSystemText({}, 'web.form_list.add')).toBe('Add entry');
    });

    it('returns the key', () => {
        expect(resolveSystemText(texts, 'web.unknown')).toBe('web.unknown');
    });

    it('fills params', () => {
        expect(resolveSystemText(
            { 'web.on_behalf.saving_for': 'Speichern für {{name}}' },
            'web.on_behalf.saving_for',
            { name: 'Ana' },
        )).toBe('Speichern für Ana');
        expect(resolveSystemText(null, 'web.on_behalf.saving_for', { name: 'Ana' })).toBe('Saving for Ana');
        expect(resolveSystemText({ k: '{{ count }} of {{total}}, {{other}}' }, 'k', { count: 3, total: 9 }))
            .toBe('3 of 9, {{other}}');
    });
});
