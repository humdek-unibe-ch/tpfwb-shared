/*
 * SPDX-FileCopyrightText: 2026 Humdek, University of Bern
 * SPDX-License-Identifier: MPL-2.0
 */

import { describe, expect, it } from 'vitest';
import { activeCueText, parseWebVtt } from '../webVtt';

describe('parseWebVtt', () => {
    it('reads cues', () => {
        const source = [
            '\uFEFFWEBVTT - a talk',
            '',
            'NOTE 00:00.000 --> 00:09.000',
            'not a caption',
            '',
            'second',
            '01:00:02.500 --> 01:00:04.000 align:start line:0',
            'Fish &amp; chips',
            '&lt;ready&gt;',
            '',
            '00:01.000 --> 00:02.250',
            'Hello <b>world</b>',
            '',
        ].join('\r\n');

        expect(parseWebVtt(source)).toEqual([
            { start: 1, end: 2.25, text: 'Hello world' },
            { start: 3602.5, end: 3604, text: 'Fish & chips\n<ready>' },
        ]);
    });

    it('skips a block that cannot be shown and keeps the rest', () => {
        const source = [
            'WEBVTT',
            'STYLE\n::cue { color: red }',
            '0:01 --> 0:02\nbad times',
            '00:05.000 --> 00:05.000\nno length',
            '00:06.000 --> 00:07.000\n<i></i>',
            '00:08.000 --> 00:09.000\nkept',
        ].join('\n\n');

        expect(parseWebVtt(source)).toEqual([{ start: 8, end: 9, text: 'kept' }]);
    });

    it('refuses what is no WebVTT', () => {
        expect(parseWebVtt('hello')).toEqual([]);
        expect(parseWebVtt('')).toEqual([]);
    });
});

describe('activeCueText', () => {
    const cues = [
        { start: 0, end: 1, text: 'first' },
        { start: 1, end: 2, text: 'second' },
    ];

    it('the active text', () => {
        expect(activeCueText(cues, 1)).toBe('second');
    });

    it('joins cues that overlap and is empty when none is active', () => {
        expect(activeCueText([...cues, { start: 1, end: 3, text: 'third' }], 1.5)).toBe('second\nthird');
        expect(activeCueText(cues, 2)).toBe('');
    });
});
