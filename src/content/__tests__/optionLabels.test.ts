/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/
import { describe, expect, it } from 'vitest';
import {
    parseOptionCatalog,
    parseOptionCodes,
    resolveOptionLabel,
    resolveOptionValueLabels,
    resolveOptions,
} from '../optionLabels';

describe('option catalog helpers', () => {
    it('parses the catalog and keeps the label the server filled and the metadata', () => {
        const raw = JSON.stringify([
            { value: 'release', label: 'Freigabe', sort: 1, disabled: false, meta: { color: 'blue' } },
            { value: 'feature', sort: 2 },
        ]);
        expect(parseOptionCatalog(raw)).toEqual([
            { value: 'release', label: 'Freigabe', sort: 1, disabled: false, meta: { color: 'blue' } },
            { value: 'feature', sort: 2 },
        ]);
    });

    it('drops items without a value and ignores an empty label', () => {
        expect(parseOptionCatalog([{ label: 'No value' }, { value: ' ' }, { value: 'a', label: '  ' }, 'x', null]))
            .toEqual([{ value: 'a' }]);
        expect(parseOptionCatalog('not json')).toEqual([]);
    });

    it('draws the label of the item and falls back to the code', () => {
        const catalog = JSON.stringify([
            { value: 'release', label: 'Freigabe' },
            { value: 'feature' },
        ]);
        expect(resolveOptions(catalog)).toEqual([
            { value: 'release', label: 'Freigabe' },
            { value: 'feature', label: 'feature' },
        ]);
        expect(resolveOptionLabel('release', parseOptionCatalog(catalog))).toBe('Freigabe');
        expect(resolveOptionLabel('notice', parseOptionCatalog(catalog))).toBe('notice');
        expect(resolveOptionLabel(null, [])).toBe('');
    });

    it('reads no label from any other key: the label of an option is only `label`', () => {
        const old = JSON.stringify([
            { value: 'release', text: 'Release', description: 'Release notes' },
        ]);
        expect(resolveOptions(old)).toEqual([
            { value: 'release', label: 'release', meta: { description: 'Release notes' } },
        ]);
    });

    it('resolves stored single and multi codes without persisting labels', () => {
        expect(parseOptionCodes('release, notice')).toEqual(['release', 'notice']);
        expect(parseOptionCodes(['release', '', 'notice'])).toEqual(['release', 'notice']);
        expect(resolveOptionValueLabels(
            'release,notice,gone',
            [{ value: 'release', label: 'Freigabe' }, { value: 'notice' }],
        )).toEqual(['Freigabe', 'notice', 'gone']);
    });
});