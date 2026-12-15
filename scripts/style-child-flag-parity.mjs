/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/

/**
 * Child-flag parity between `@tpfwb/shared` BASE_STYLE_REGISTRY and the
 * backend seed (`db/seed/styles.sql` + `rel_styles_allowed_relationships.sql`).
 *
 * For every core registry style with `canHaveChildren: false` that also appears
 * in the seed, the seed must set `can_have_children = 0` and list no allowed
 * children. Seed style names still written in pre-kebab camelCase are normalised
 * with the same map as backend migration `Version20260618120000`.
 *
 * Registry styles that are not in the seed file (added by later migrations) are
 * reported as SKIP, not DRIFT — the seed is the initial load only. Seed styles
 * whose normalised name is absent from the registry are DRIFT.
 */

/**
 * camelCase → kebab-case renames applied after the seed is loaded
 * (`Version20260618120000`). Keep in lockstep with that migration.
 */
export const SEED_STYLE_NAME_RENAMES = {
    resetPassword: 'reset-password',
    twoFactorAuth: 'two-factor-auth',
    noAccess: 'no-access',
    notFound: 'not-found',
    entryList: 'entry-list',
    entryRecord: 'entry-record',
    entryRecordDelete: 'entry-record-delete',
    showUserInput: 'show-user-input',
    refContainer: 'ref-container',
    dataContainer: 'data-container',
};

/**
 * Styles removed from BASE_STYLE_REGISTRY in this package (0.1.2) that may still
 * appear in the backend seed until the backend migration of the same task deletes them.
 * They are not drift against the shared registry.
 */
export const RETIRED_SEED_STYLE_NAMES = new Set([
    'entry-list',
    'entry-record',
    'entry-record-delete',
    'entry-record-form',
    'entry-table',
    'data-container',
    'show-user-input',
]);

/**
 * @param {string} name
 * @returns {string}
 */
export function normalizeSeedStyleName(name) {
    return SEED_STYLE_NAME_RENAMES[name] ?? name;
}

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
const STYLES_ROW_RE = /^\((\d+),\s*'([^']+)',\s*\d+,\s*'.*',\s*([01])\)[;,]?$/;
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
 * @returns {Map<string, { id: number, canHaveChildren: number, seedName: string }>}
 *   keyed by normalised (kebab) style name
 */
export function parseStylesSeed(sql) {
    /** @type {Map<string, { id: number, canHaveChildren: number, seedName: string }>} */
    const styles = new Map();
    // Seed files are one INSERT row per line (see styles.sql header).
    for (const raw of sql.split(/\r?\n/)) {
        const line = raw.trim();
        const match = STYLES_ROW_RE.exec(line);
        if (!match) {
            continue;
        }
        const id = Number(match[1]);
        const seedName = match[2];
        const canHaveChildren = Number(match[3]);
        const name = normalizeSeedStyleName(seedName);
        styles.set(name, { id, canHaveChildren, seedName });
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
        if (canHaveChildren) {
            continue;
        }
        const seed = seedStyles.get(name);
        if (!seed) {
            lines.push(
                `SKIP:  style child-flag "${name}" - registry has canHaveChildren:false but the style is absent from db/seed/styles.sql (added by later migrations).`,
            );
            continue;
        }
        if (seed.canHaveChildren !== 0) {
            drift = true;
            lines.push(
                `DRIFT: style child-flag "${name}" - registry canHaveChildren:false but seed can_have_children=${seed.canHaveChildren} (seed name "${seed.seedName}").`,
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

    for (const [name, seed] of seedStyles) {
        if (!registryMap.has(name)) {
            if (RETIRED_SEED_STYLE_NAMES.has(name)) {
                lines.push(
                    `SKIP:  style child-flag "${name}" - present in seed (as "${seed.seedName}") but retired from BASE_STYLE_REGISTRY (pending backend removal).`,
                );
                continue;
            }
            drift = true;
            lines.push(
                `DRIFT: style child-flag "${name}" - present in seed (as "${seed.seedName}") but absent from BASE_STYLE_REGISTRY.`,
            );
        }
    }

    return { drift, lines };
}
