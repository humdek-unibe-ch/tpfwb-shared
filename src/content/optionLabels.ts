/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/
/**
 * Cross-platform helpers for user-owned option catalogs in CMS styles.
 *
 * The selected data row stores only stable option codes. A catalog item is `{ value, label? }`: the `value` is the
 * code that names one answer for as long as it exists, the `label` is the text of the option in the visitor's
 * language. The stored catalog holds no label (the text store does); the server fills `label` into every item when it
 * renders a page, published or preview, along the translation chain. An item with no text carries no `label` and shows
 * its code.
 */

export interface IOptionCatalogEntry {
    value: string;
    /** The text of the option in the visitor's language, filled by the server on render; absent when the option has none. */
    label?: string;
    sort?: number;
    disabled?: boolean;
    meta?: Record<string, unknown>;
}

export interface IResolvedOption {
    value: string;
    label: string;
    sort?: number;
    disabled?: boolean;
    meta?: Record<string, unknown>;
}

export interface IOptionStyleConfig {
    catalogField: 'options' | 'radio_options' | 'combobox_options' | 'segmented_control_data';
    multipleField?: 'is_multiple' | 'web_combobox_multi_select';
}

/**
 * Option-bearing core styles and the fields that define their catalogs.
 * Boolean `checkbox` is intentionally absent because it is not an enum group.
 */
export const OPTION_STYLE_CONFIGS = {
    select: {
        catalogField: 'options',
        multipleField: 'is_multiple',
    },
    radio: {
        catalogField: 'radio_options',
    },
    combobox: {
        catalogField: 'combobox_options',
        multipleField: 'web_combobox_multi_select',
    },
    'segmented-control': {
        catalogField: 'segmented_control_data',
    },
} as const satisfies Record<string, IOptionStyleConfig>;

export type TOptionStyleName = keyof typeof OPTION_STYLE_CONFIGS;

function parseJson(raw: unknown): unknown {
    if (typeof raw !== 'string' || raw.trim() === '') {
        return raw;
    }
    try {
        return JSON.parse(raw);
    } catch {
        return raw;
    }
}

function toString(value: unknown): string | null {
    if (typeof value !== 'string') return null;
    const trimmed = value.trim();
    return trimmed === '' ? null : trimmed;
}

/**
 * Parse an option catalog from style field content: `[{ value, label?, sort?, disabled?, meta? }]`.
 * An item without a usable `value` is dropped.
 */
export function parseOptionCatalog(raw: unknown): IOptionCatalogEntry[] {
    const parsed = parseJson(raw);
    if (!Array.isArray(parsed)) return [];

    const entries: IOptionCatalogEntry[] = [];
    for (const item of parsed) {
        if (item == null || typeof item !== 'object') continue;
        const record = item as Record<string, unknown>;
        const value = toString(record.value);
        if (!value) continue;
        const explicitMeta = record.meta
            && typeof record.meta === 'object'
            && !Array.isArray(record.meta)
            ? record.meta as Record<string, unknown>
            : {};
        const legacyDescription = toString(record.description);
        const meta = legacyDescription && explicitMeta.description === undefined
            ? { ...explicitMeta, description: legacyDescription }
            : explicitMeta;
        const label = toString(record.label);
        entries.push({
            value,
            ...(label !== null ? { label } : {}),
            ...(typeof record.sort === 'number' ? { sort: record.sort } : {}),
            ...(typeof record.disabled === 'boolean' ? { disabled: record.disabled } : {}),
            ...(Object.keys(meta).length > 0 ? { meta } : {}),
        });
    }
    return entries;
}

/** The label of an option code in a catalog: its text, else the code itself. */
export function resolveOptionLabel(
    code: string | null | undefined,
    catalog: readonly IOptionCatalogEntry[],
): string {
    if (!code) return '';
    return catalog.find((entry) => entry.value === code)?.label ?? code;
}

/** The options of a catalog as the controls draw them: every item with its text, else its code. */
export function resolveOptions(catalogRaw: unknown): IResolvedOption[] {
    return parseOptionCatalog(catalogRaw).map((entry) => ({
        value: entry.value,
        label: entry.label ?? entry.value,
        ...(entry.sort !== undefined ? { sort: entry.sort } : {}),
        ...(entry.disabled !== undefined ? { disabled: entry.disabled } : {}),
        ...(entry.meta ? { meta: entry.meta } : {}),
    }));
}

/** Normalize a stored single value, comma-separated multi value, or array. */
export function parseOptionCodes(value: unknown): string[] {
    const rawCodes = Array.isArray(value)
        ? value
        : (typeof value === 'string' ? value.split(',') : []);

    return rawCodes
        .filter((code): code is string => typeof code === 'string')
        .map((code) => code.trim())
        .filter((code) => code !== '');
}

/** The labels of the stored code or codes of an answer, in the order stored; a code no item names shows itself. */
export function resolveOptionValueLabels(value: unknown, catalogRaw: unknown): string[] {
    const catalog = parseOptionCatalog(catalogRaw);
    return parseOptionCodes(value)
        .map((code) => resolveOptionLabel(code, catalog))
        .filter((label) => label !== '');
}