/*
 * SPDX-FileCopyrightText: 2026 Humdek, University of Bern
 * SPDX-License-Identifier: MPL-2.0
 */

import { describe, expect, it } from 'vitest';
import { parseLoopTable, serializeLoopTable, type ILoopTable } from '../loopTable';

const EXAMPLE: ILoopTable = {
    columns: [
        { key: 'name', type: 'plain' },
        { key: 'role', type: 'text' },
    ],
    rows: [
        {
            id: 'r1',
            values: { name: 'Ada' },
            cells: [{ column: 'role' }],
        },
    ],
};

describe('loopTable', () => {
    it('keeps a table', () => {
        const raw = JSON.stringify(EXAMPLE);
        const parsed = parseLoopTable(raw);
        expect(parsed).toEqual(EXAMPLE);
        expect(JSON.parse(serializeLoopTable(parsed!))).toEqual(EXAMPLE);
    });

    it('refuses another shape', () => {
        expect(parseLoopTable('[{"title":"x"}]')).toBeNull();
    });

    it('reads an empty values list as no values', () => {
        const row = (values: unknown): string =>
            JSON.stringify({
                columns: [{ key: 'role', type: 'text' }],
                rows: [{ id: 'r1', values, cells: [{ column: 'role' }] }],
            });
        expect(parseLoopTable(row([]))).toEqual({
            columns: [{ key: 'role', type: 'text' }],
            rows: [{ id: 'r1', values: {}, cells: [{ column: 'role' }] }],
        });
        expect(parseLoopTable(row(['Ada']))).toBeNull();
    });

    it('writes one cell per text column', () => {
        const withExtra: ILoopTable = {
            columns: EXAMPLE.columns,
            rows: [
                {
                    id: 'r1',
                    values: { name: 'Ada', role: 'should-drop' },
                    cells: [{ column: 'role' }, { column: 'name' }],
                },
            ],
        };
        const written = JSON.parse(serializeLoopTable(withExtra)) as ILoopTable;
        expect(written.rows[0].cells).toEqual([{ column: 'role' }]);
        expect(written.rows[0].values).toEqual({ name: 'Ada' });
    });
});
