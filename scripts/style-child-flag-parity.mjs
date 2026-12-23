/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/

/**
 * Child-flag parity between `@tpfwb/shared` BASE_STYLE_REGISTRY and the
 * backend seed (`db/seed/styles.sql` + `rel_styles_allowed_relationships.sql`).
 *
 * The seed is the full catalogue of a fresh install. For every core registry
 * style with `canHaveChildren: false`, the seed must set `can_have_children = 0`
 * and list no allowed children. Every registry style missing from the seed is
 * DRIFT. After release 0.1.0 later migrations may add styles; this branch then
 * needs a list of those styles.
 *
 * Seed styles whose name is absent from the registry are DRIFT.
 */

/**
 * Parse `BASE_STYLE_REGISTRY` entries from the TypeScript source.
 *
 * @param {string} source
 * @returns {Map<string, boolean>} style name → canHaveChildren
 */
export function parseBaseStyleRegistry(source) {
    const startMarker = 'export const BASE_STYLE_REGISTRY';
    const start = source.indexOf(startMarker);
    if (start < 0) {
        throw new Error('BASE_STYLE_REGISTRY declaration not found in registry source');
    }
    const braceStart = source.indexOf('{', start);
    if (braceStart < 0) {
        throw new Error('BASE_STYLE_REGISTRY object body not found');
    }
    let depth = 0;
    let end = -1;
    for (let i = braceStart; i < source.length; i += 1) {
        const ch = source[i];
        if (ch === '{') depth += 1;
        else if (ch === '}') {
            depth -= 1;
            if (depth === 0) {
                end = i;
                break;
            }
        }
    }
    if (end < 0) {
        throw new Error('BASE_STYLE_REGISTRY object body is unclosed');
    }
    const body = source.slice(braceStart + 1, end);
    /** @type {Map<string, boolean>} */
    const entries = new Map();
    const entryRe = /(?:'([^']+)'|([A-Za-z][\w-]*))\s*:\s*\{/g;
    let match = entryRe.exec(body);
    while (match) {
        const name = match[1] ?? match[2];
        const objectStart = match.index + match[0].length - 1;
        let objectDepth = 0;
        let objectEnd = -1;
        for (let i = objectStart; i < body.length; i += 1) {
            const ch = body[i];
            if (ch === '{') objectDepth += 1;
            else if (ch === '}') {
                objectDepth -= 1;
                if (objectDepth === 0) {
                    objectEnd = i;
                    break;
                }
            }
        }
        if (objectEnd < 0) {
            throw new Error(`Unclosed registry entry for style "${name}"`);
        }
        const objectBody = body.slice(objectStart, objectEnd + 1);
        const flagMatch = /canHaveChildren\s*:\s*(true|false)/.exec(objectBody);
        if (!flagMatch) {
            throw new Error(`Registry entry "${name}" has no canHaveChildren flag`);
        }
        entries.set(name, flagMatch[1] === 'true');
        entryRe.lastIndex = objectEnd + 1;
        match = entryRe.exec(body);
    }
    return entries;
}

/** Matches one INSERT value row ending in `),`, `);` or bare `)`. */
const STYLES_ROW_RE = /^\((\d+),\s*'([^']+)',\s*\d+,\s*\d+,\s*'.*',\s*([01])\)[;,]?$/;
const RELATIONSHIPS_ROW_RE = /^\((\d+),\s*\d+\)[;,]?$/;

/**
 * @param {string} sql
 * @param {RegExp} rowRe
 * @param {string} fileLabel
 * @returns {{ unparsable: string[] }}
 */
function collectUnparsableSeedRows(sql, rowRe, fileLabel) {
    /** @type {string[]} */
    const unparsable = [];
    let lineNo = 0;
    for (const raw of sql.split(/\r?\n/)) {
        lineNo += 1;
        const line = raw.trim();
        if (!line.startsWith('(')) {
            continue;
        }
        if (!rowRe.test(line)) {
            unparsable.push(
                `ERROR: ${fileLabel} line ${lineNo}: unparsable row: ${line}`,
            );
        }
    }
    return { unparsable };
}

/**
 * Parse seed `styles.sql` INSERT rows.
 *
 * @param {string} sql
 * @returns {Map<string, { id: number, canHaveChildren: number }>}
 *   keyed by the seed name
 */
export function parseStylesSeed(sql) {
    /** @type {Map<string, { id: number, canHaveChildren: number }>} */
    const styles = new Map();
    // Seed files are one INSERT row per line (see styles.sql header).
    for (const raw of sql.split(/\r?\n/)) {
        const line = raw.trim();
        const match = STYLES_ROW_RE.exec(line);
        if (!match) {
            continue;
        }
        const id = Number(match[1]);
        const name = match[2];
        const canHaveChildren = Number(match[3]);
        styles.set(name, { id, canHaveChildren });
    }
    return styles;
}

/**
 * Parse `rel_styles_allowed_relationships.sql` parent style ids.
 *
 * @param {string} sql
 * @returns {Set<number>} parent style ids that have at least one allowed child
 */
export function parseAllowedRelationshipParentIds(sql) {
    /** @type {Set<number>} */
    const parents = new Set();
    for (const raw of sql.split(/\r?\n/)) {
        const match = RELATIONSHIPS_ROW_RE.exec(raw.trim());
        if (match) {
            parents.add(Number(match[1]));
        }
    }
    return parents;
}

/**
 * Compare registry child flags with a seed text pair.
 *
 * @param {Map<string, boolean> | Record<string, boolean>} registry
 *   style name → canHaveChildren
 * @param {string} stylesSql
 * @param {string} relationshipsSql
 * @returns {{ drift: boolean, lines: string[] }}
 */
export function checkChildFlagParity(registry, stylesSql, relationshipsSql) {
    /** @type {Map<string, boolean>} */
    const registryMap = registry instanceof Map
        ? registry
        : new Map(Object.entries(registry));
    const seedStyles = parseStylesSeed(stylesSql);
    const parentsWithChildren = parseAllowedRelationshipParentIds(relationshipsSql);
    /** @type {string[]} */
    const lines = [];
    let drift = false;

    const stylesParse = collectUnparsableSeedRows(
        stylesSql,
        STYLES_ROW_RE,
        'db/seed/styles.sql',
    );
    const relationshipsParse = collectUnparsableSeedRows(
        relationshipsSql,
        RELATIONSHIPS_ROW_RE,
        'db/seed/rel_styles_allowed_relationships.sql',
    );
    for (const errorLine of [...stylesParse.unparsable, ...relationshipsParse.unparsable]) {
        drift = true;
        lines.push(errorLine);
    }

    for (const [name, canHaveChildren] of registryMap) {
        const seed = seedStyles.get(name);
        if (!seed) {
            // Every registry style missing from the seed is drift. After
            // release 0.1.0 later migrations may add styles; this branch then
            // needs a list of those styles.
            drift = true;
            lines.push(
                `DRIFT: style child-flag "${name}" - in BASE_STYLE_REGISTRY but absent from db/seed/styles.sql.`,
            );
            continue;
        }
        if (canHaveChildren) {
            continue;
        }
        if (seed.canHaveChildren !== 0) {
            drift = true;
            lines.push(
                `DRIFT: style child-flag "${name}" - registry canHaveChildren:false but seed can_have_children=${seed.canHaveChildren}.`,
            );
            continue;
        }
        if (parentsWithChildren.has(seed.id)) {
            drift = true;
            lines.push(
                `DRIFT: style child-flag "${name}" - registry canHaveChildren:false but seed lists allowed children for style id ${seed.id}.`,
            );
            continue;
        }
        lines.push(
            `OK:    style child-flag "${name}" - seed can_have_children=0 and no allowed-children rows.`,
        );
    }

    for (const [name] of seedStyles) {
        if (!registryMap.has(name)) {
            drift = true;
            lines.push(
                `DRIFT: style child-flag "${name}" - present in seed but absent from BASE_STYLE_REGISTRY.`,
            );
        }
    }

    return { drift, lines };
}
