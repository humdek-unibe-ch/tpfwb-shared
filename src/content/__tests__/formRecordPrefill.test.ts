/*
 * SPDX-FileCopyrightText: 2026 Humdek, University of Bern
 * SPDX-License-Identifier: MPL-2.0
 */

import { describe, expect, it } from 'vitest';
import {
    asRecordVersion,
    flattenFormRecordPrefillValues,
    parseFormRecordPrefill,
} from '../formRecordPrefill';

const RECORD_12 = '3f2b8c1e-9d4a-4b7e-8f21-0c6d5a4e3b19';
const RECORD_1 = '4a3c9d2e-0e5b-4c8f-9a32-1d7e6b5f4c20';
const RECORD_2 = '5b4d8e2a-1c6f-4d9a-8b43-2e8f7c6d5a41';
const RECORD_3 = '6c5e9f3b-2d70-4eab-9c54-3f908d7e6b52';
const RECORD_7 = '7d6f0a4c-3e81-4fbc-ad65-4a019e8f7c63';
const RECORD_5 = '8e701b5d-4f92-40cd-be76-5b12af907d74';
const RECORD_6 = '9f812c6e-50a3-41de-8f87-6c23b0a18e85';
const RECORD_9 = 'a0933d7f-61b4-42ef-9088-7d34c1b29f96';

describe('the record version of a prefill', () => {
    it('is read from the rows and never becomes a form field', () => {
        const result = parseFormRecordPrefill({
            section_data: [
                { record_id: RECORD_12, id_languages: null, _version: 4, title: 'Hello' },
                { record_id: RECORD_12, id_languages: 2, _version: 4, title: 'Hello' },
            ],
            children: [{ name: { content: 'title' }, translatable: { content: '0' } }],
        });
        expect(result).toEqual({ recordId: RECORD_12, values: { title: 'Hello' }, version: 4 });
        expect(Object.keys(result.values)).not.toContain('_version');
    });

    it('is the version of the record the prefill is for, not of another one', () => {
        const result = parseFormRecordPrefill({
            section_data: [
                { record_id: RECORD_1, id_languages: null, _version: 2, title: 'first' },
                { record_id: RECORD_2, id_languages: null, _version: 9, title: 'second' },
            ],
            children: [{ name: { content: 'title' }, translatable: { content: '0' } }],
        });
        expect(result.recordId).toBe(RECORD_1);
        expect(result.version).toBe(2);
    });

    it('is absent when the page offered none, and a malformed one is not trusted', () => {
        expect(parseFormRecordPrefill({ section_data: [{ record_id: RECORD_3, id_languages: null, title: 'x' }] })).not.toHaveProperty('version');
        for (const bad of [0, -1, 1.5, '0', '01', 'x', '', null, true, {}]) {
            expect(parseFormRecordPrefill({ section_data: [{ record_id: RECORD_3, id_languages: null, _version: bad }] })).not.toHaveProperty('version');
        }
    });

    it('asRecordVersion accepts a whole number of at least 1 as a number or as digits', () => {
        expect(asRecordVersion(7)).toBe(7);
        expect(asRecordVersion('7')).toBe(7);
        expect(asRecordVersion(' 12 ')).toBe(12);
        expect(asRecordVersion('0')).toBeNull();
        expect(asRecordVersion('07')).toBeNull();
        expect(asRecordVersion(Number.NaN)).toBeNull();
        expect(asRecordVersion(Number.MAX_SAFE_INTEGER + 2)).toBeNull();
        expect(asRecordVersion(undefined)).toBeNull();
    });
});

describe('parseFormRecordPrefill', () => {
    it('returns empty create state when section_data is missing', () => {
        expect(parseFormRecordPrefill({})).toEqual({ recordId: null, values: {} });
        expect(parseFormRecordPrefill({ section_data: null })).toEqual({
            recordId: null,
            values: {},
        });
        expect(parseFormRecordPrefill({ section_data: [] })).toEqual({
            recordId: null,
            values: {},
        });
    });

    it('flattens the first hydrated record and skips metadata fields', () => {
        const result = parseFormRecordPrefill({
            section_data: [
                {
                    record_id: RECORD_12,
                    id_users: 3,
                    user_name: 'qa.user',
                    id_languages: null,
                    title: 'Hello',
                    body: 'World',
                },
            ],
            children: [
                { name: { content: 'title' }, translatable: { content: '0' } },
                { name: { content: 'body' }, translatable: { content: '0' } },
            ],
        });
        expect(result).toEqual({
            recordId: RECORD_12,
            values: { title: 'Hello', body: 'World' },
        });
    });

    it('skips every spelling of the trigger type, so a form never writes it back', () => {
        const result = parseFormRecordPrefill({
            section_data: [
                {
                    record_id: RECORD_7,
                    entry_date: '2026-11-13 10:00:00',
                    id_users: 3,
                    user_code: 'ABC',
                    id_action_trigger_types: 73,
                    id_actionTriggerTypes: 73,
                    triggerType: 'updated',
                    id_languages: null,
                    language_locale: null,
                    language_name: null,
                    title: 'Hello',
                },
            ],
            children: [{ name: { content: 'title' }, translatable: { content: '0' } }],
        });
        expect(result).toEqual({ recordId: RECORD_7, values: { title: 'Hello' } });
    });

    it('accumulates per-language values for translatable fields', () => {
        const result = parseFormRecordPrefill({
            section_data: [
                { record_id: RECORD_5, id_languages: null, bio: 'Seed without a language' },
                { record_id: RECORD_5, id_languages: 1, bio: 'DE bio' },
                { record_id: RECORD_5, id_languages: 2, bio: 'EN bio' },
            ],
            children: [{ name: { content: 'bio' }, translatable: { content: '1' } }],
        });
        expect(result.recordId).toBe(RECORD_5);
        expect(result.values.bio).toEqual([
            { language_id: 1, value: 'DE bio' },
            { language_id: 2, value: 'EN bio' },
        ]);
    });

    it('keeps the value of the row without a language when no language row follows', () => {
        const result = parseFormRecordPrefill({
            section_data: [{ record_id: RECORD_6, id_languages: null, bio: 'Only without a language' }],
            children: [{ name: { content: 'bio' }, translatable: { content: '1' } }],
        });
        expect(result.values.bio).toBe('Only without a language');
    });

    it('ignores malformed rows and nested non-scalar field values', () => {
        const result = parseFormRecordPrefill({
            section_data: [
                null,
                'skip',
                { record_id: 'nope', title: 'x' },
                { record_id: RECORD_9, id_languages: null, title: 'ok', nested: { a: 1 }, list: [1, 2] },
            ],
            children: [{ name: { content: 'title' }, translatable: { content: '0' } }],
        });
        expect(result).toEqual({ recordId: RECORD_9, values: { title: 'ok' } });
    });

    it('accepts a public-id record_id and refuses a counting number', () => {
        const accepted = parseFormRecordPrefill({
            section_data: [{ record_id: RECORD_12, id_languages: null, name: 'Ada' }],
            children: [{ name: { content: 'name' }, translatable: { content: '0' } }],
        });
        expect(accepted).toEqual({ recordId: RECORD_12, values: { name: 'Ada' } });

        const refused = parseFormRecordPrefill({
            section_data: [{ record_id: '42', id_languages: null, name: 'Ada' }],
            children: [{ name: { content: 'name' }, translatable: { content: '0' } }],
        });
        expect(refused).toEqual({ recordId: null, values: {} });
    });
});

describe('flattenFormRecordPrefillValues', () => {
    it('prefers the requested language, else the first language', () => {
        const values = {
            bio: [
                { language_id: 1, value: 'DE' },
                { language_id: 2, value: 'EN' },
            ],
            title: 'plain',
        };
        expect(flattenFormRecordPrefillValues(values, 2)).toEqual({
            bio: 'EN',
            title: 'plain',
        });
        expect(flattenFormRecordPrefillValues(values)).toEqual({
            bio: 'DE',
            title: 'plain',
        });
    });

    it('keeps file cells out of the flattened string map', () => {
        expect(
            flattenFormRecordPrefillValues({
                title: 'Hello',
                portrait: {
                    files: [{ index: 0, name: 'a.jpg', url: '/lists/1/records/2/files/portrait?page_id=3&index=0' }],
                },
            }),
        ).toEqual({ title: 'Hello' });
    });
});

describe('file-input prefill (contract 4)', () => {
    it('keeps the server files list and never a storage key', () => {
        const result = parseFormRecordPrefill({
            section_data: [
                {
                    record_id: RECORD_9,
                    id_languages: null,
                    _version: 2,
                    title: 'Photo',
                    portrait: {
                        files: [
                            {
                                index: 0,
                                name: 'shot.jpg',
                                mime: 'image/jpeg',
                                size: 12,
                                url: '/lists/5/records/9/files/portrait?page_id=1&index=0',
                            },
                        ],
                    },
                },
            ],
            children: [
                { name: { content: 'title' }, translatable: { content: '0' } },
                { name: { content: 'portrait' }, translatable: { content: '0' } },
            ],
        });
        expect(result.values.portrait).toEqual({
            files: [
                {
                    index: 0,
                    name: 'shot.jpg',
                    mime: 'image/jpeg',
                    size: 12,
                    url: '/lists/5/records/9/files/portrait?page_id=1&index=0',
                },
            ],
        });
        expect(JSON.stringify(result.values)).not.toContain('uploads/form-files');
    });
});
