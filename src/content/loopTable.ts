/*
 * SPDX-FileCopyrightText: 2026 Humdek, University of Bern
 * SPDX-License-Identifier: MPL-2.0
 */

/**
 * The structured shape of a `loop` section's `loop` property: columns and rows.
 * Text columns are translated through the text store (`loop.<rowId>.cell.<column>`);
 * plain columns keep their values in `values`.
 *
 *     { "columns": [ { "key": "name", "type": "plain" }, { "key": "role", "type": "text" } ],
 *       "rows": [ { "id": "r1", "values": { "name": "Ada" }, "cells": [ { "column": "role" } ] } ] }
 */

export interface ILoopColumn {
    key: string;
    type: 'plain' | 'text';
}

export interface ILoopRow {
    id: string;
    values: Record<string, string>;
    cells: { column: string }[];
}

export interface ILoopTable {
    columns: ILoopColumn[];
    rows: ILoopRow[];
}

/** Text-store key for the translated cell of one text column in one row. */
export function loopTextKey(rowId: string, column: string): string {
    return `loop.${rowId}.cell.${column}`;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** A row without plain values: the server's JSON writer turns an empty object into an empty list. */
function isEmptyList(value: unknown): boolean {
    return Array.isArray(value) && value.length === 0;
}

function isColumn(value: unknown): value is ILoopColumn {
    if (!isPlainObject(value)) {
        return false;
    }
    return (
        typeof value.key === 'string'
        && (value.type === 'plain' || value.type === 'text')
    );
}

function isRow(value: unknown): value is ILoopRow {
    if (!isPlainObject(value) || typeof value.id !== 'string') {
        return false;
    }
    if (!isPlainObject(value.values) && !isEmptyList(value.values)) {
        return false;
    }
    for (const cellValue of Object.values(value.values as object)) {
        if (typeof cellValue !== 'string') {
            return false;
        }
    }
    if (!Array.isArray(value.cells)) {
        return false;
    }
    for (const cell of value.cells) {
        if (!isPlainObject(cell) || typeof cell.column !== 'string') {
            return false;
        }
    }
    return true;
}

/**
 * Parse a loop property value. Empty text is an empty table; any other shape
 * that is not {@link ILoopTable} is `null`. An empty `values` list is read as no values.
 */
export function parseLoopTable(raw: string): ILoopTable | null {
    if (raw === '') {
        return { columns: [], rows: [] };
    }
    let parsed: unknown;
    try {
        parsed = JSON.parse(raw) as unknown;
    } catch {
        return null;
    }
    if (!isPlainObject(parsed) || !Array.isArray(parsed.columns) || !Array.isArray(parsed.rows)) {
        return null;
    }
    if (!parsed.columns.every(isColumn) || !parsed.rows.every(isRow)) {
        return null;
    }
    return {
        columns: parsed.columns,
        rows: parsed.rows.map((row) => ({
            id: row.id,
            values: { ...row.values },
            cells: row.cells.map((cell) => ({ column: cell.column })),
        })),
    };
}

/**
 * Serialize a table: every row gets exactly one `cells` entry per `text` column
 * and only `plain` columns in `values`.
 */
export function serializeLoopTable(table: ILoopTable): string {
    const textKeys = table.columns.filter((column) => column.type === 'text').map((column) => column.key);
    const plainKeys = table.columns.filter((column) => column.type === 'plain').map((column) => column.key);
    const rows = table.rows.map((row) => {
        const values: Record<string, string> = {};
        for (const key of plainKeys) {
            values[key] = row.values[key] ?? '';
        }
        return {
            id: row.id,
            values,
            cells: textKeys.map((column) => ({ column })),
        };
    });
    return JSON.stringify({ columns: table.columns, rows });
}
