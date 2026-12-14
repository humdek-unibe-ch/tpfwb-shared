/*
 * SPDX-FileCopyrightText: 2026 Humdek, University of Bern
 * SPDX-License-Identifier: MPL-2.0
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
    MAX_TEXT_KEY_BYTES,
    decodeTextKeySegment,
    encodeTextKeySegment,
    parseTextItemKey,
    textItemKey,
    textKeyFits,
} from '../textKey';

/**
 * The key encoder against the cases both suites share (P1-A6): the backend reads the same file in
 * `tests/Unit/Text/TextKeyTest.php`, so the PHP and the TypeScript encoder cannot drift. The file lives in the
 * backend checkout next to this one (CI checks it out as a sibling, like the schema parity check).
 */
const FIXTURE = join(__dirname, '..', '..', '..', '..', 'tpfwb-backend', 'tests', 'fixtures', 'text-store', 'key-encoding.json');

interface ISegmentCase { name: string; input: string; expected: string }
interface IItemCase { name: string; property: string; itemId: string; member: string | null; expected: string }
interface IParsedCase { name: string; key: string; expected: { property: string; itemId: string; member: string | null } | null }
interface ILimitCase { name: string; property: string; itemId: string; member: string | null; fits: boolean }
interface IFixture {
    maxKeyBytes: number;
    segments: ISegmentCase[];
    items: IItemCase[];
    parsedItems: IParsedCase[];
    limit: ILimitCase[];
}

const fixtureExists = existsSync(FIXTURE);
const fixture: IFixture | null = fixtureExists ? (JSON.parse(readFileSync(FIXTURE, 'utf8')) as IFixture) : null;

describe('text key encoder: the cases both suites share', () => {
    it.skipIf(!fixtureExists)('finds the shared fixture of the backend checkout', () => {
        expect(fixture).not.toBeNull();
        expect(fixture?.maxKeyBytes).toBe(MAX_TEXT_KEY_BYTES);
    });

    it.skipIf(!fixtureExists).each(fixture?.segments ?? [])('encodes a segment: $name', (testCase) => {
        expect(encodeTextKeySegment(testCase.input)).toBe(testCase.expected);
        expect(decodeTextKeySegment(testCase.expected)).toBe(testCase.input);
    });

    it.skipIf(!fixtureExists).each(fixture?.items ?? [])('builds the key of an item: $name', (testCase) => {
        expect(textItemKey(testCase.property, testCase.itemId, testCase.member)).toBe(testCase.expected);
        expect(parseTextItemKey(testCase.expected)).toEqual({
            property: testCase.property,
            itemId: testCase.itemId,
            member: testCase.member,
        });
    });

    it.skipIf(!fixtureExists).each(fixture?.parsedItems ?? [])('reads an item key back: $name', (testCase) => {
        expect(parseTextItemKey(testCase.key)).toEqual(testCase.expected);
    });

    it.skipIf(!fixtureExists).each(fixture?.limit ?? [])('applies the limit after the encoding: $name', (testCase) => {
        expect(textKeyFits(textItemKey(testCase.property, testCase.itemId, testCase.member))).toBe(testCase.fits);
    });
});

describe('text key encoder: the cases that matter, with or without the backend checkout', () => {
    it('keeps A and a as two keys and escapes the dot, the percent sign and every other byte', () => {
        expect(textItemKey('options', 'A')).toBe('options.A');
        expect(textItemKey('options', 'a')).toBe('options.a');
        expect(textItemKey('options', 'a.b')).toBe('options.a%2Eb');
        expect(textItemKey('options', 'a%2Eb')).toBe('options.a%252Eb');
        expect(textItemKey('options', 'Käse')).toBe('options.K%C3%A4se');
        expect(textItemKey('options', '😀')).toBe('options.%F0%9F%98%80');
        expect(textItemKey('cards', 'x', 'sub title')).toBe('cards.x.sub%20title');
    });

    it('reads an item key back and rejects what is no item key', () => {
        expect(parseTextItemKey('options.K%C3%A4se')).toEqual({ property: 'options', itemId: 'Käse', member: null });
        expect(parseTextItemKey('cards.x.subtitle')).toEqual({ property: 'cards', itemId: 'x', member: 'subtitle' });
        expect(parseTextItemKey('label')).toBeNull();
        expect(parseTextItemKey('a.b.c.d')).toBeNull();
        expect(parseTextItemKey('options..x')).toBeNull();
    });

    it('counts the limit in bytes after the encoding', () => {
        expect(textKeyFits(textItemKey('options', 'ä'.repeat(30)))).toBe(true);
        expect(textKeyFits(textItemKey('options', 'ä'.repeat(31)))).toBe(false);
        expect(textKeyFits('a'.repeat(MAX_TEXT_KEY_BYTES))).toBe(true);
        expect(textKeyFits('a'.repeat(MAX_TEXT_KEY_BYTES + 1))).toBe(false);
    });
});
