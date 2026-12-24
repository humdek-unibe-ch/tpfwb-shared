/*
 * SPDX-FileCopyrightText: 2026 Humdek, University of Bern
 * SPDX-License-Identifier: MPL-2.0
 */

import { describe, it, expect } from 'vitest';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import process from 'node:process';
import {
    checkChildFlagParity,
} from '../style-child-flag-parity.mjs';

/**
 * Regression coverage for the cross-repo schema-parity checker.
 *
 * The script (`scripts/check-schema-parity.mjs`) is the contract-drift safety
 * net: it fails CI when a shared TS type stops covering a required field of the
 * backend JSON schema it mirrors, and when a `canHaveChildren: false` registry
 * style is seeded as allowing children (F539). This test runs the real script
 * as a child process and asserts the binary contract:
 *   - no DRIFT / ERROR lines and a zero exit (the gate is green), and
 *   - a readable SUMMARY/RESULT footer.
 *
 * The backend schemas are read from a sibling `../tpfwb-backend` checkout
 * (present locally and in shared-tests.yml CI). When that sibling is absent the
 * script SKIPs cleanly and still exits 0, so the first two assertions hold in
 * every environment; the contract-specific assertions are guarded on the
 * schemas actually being available.
 */
const SCRIPT = path.resolve(process.cwd(), 'scripts/check-schema-parity.mjs');

function runParity(): { status: number; output: string } {
    try {
        const output = execFileSync('node', [SCRIPT], { encoding: 'utf8' });
        return { status: 0, output };
    } catch (err: unknown) {
        const e = err as { status?: number; stdout?: string; stderr?: string };
        return { status: e.status ?? 1, output: `${e.stdout ?? ''}${e.stderr ?? ''}` };
    }
}

describe('check-schema-parity script', () => {
    const { status, output } = runParity();
    const backendSchemasPresent = !output.includes('SKIP: backend API schema dir not found');

    it('reports no contract drift and exits zero', () => {
        expect(output).not.toMatch(/^DRIFT:/m);
        expect(output).not.toMatch(/^ERROR:/m);
        expect(status).toBe(0);
    });

    it('prints a readable SUMMARY/RESULT footer', () => {
        expect(output).toMatch(/^SUMMARY: \d+ OK/m);
        expect(output).toContain('RESULT: OK');
    });

    it('covers the auth, page, form and mobile-preview contracts when the backend is present', () => {
        if (!backendSchemasPresent) {
            // No sibling backend checkout -> the script SKIPs the response
            // contracts; the binary green assertions above still apply.
            expect(output).toContain('RESULT: OK');
            return;
        }
        expect(output).toContain('auth user-data');
        expect(output).toContain('CMS page payload');
        expect(output).toContain('form submit data');
        expect(output).toContain('form update data');
        expect(output).toContain('mobile preview session data');
        expect(output).toContain('mobile preview exchange data');
        expect(output).toContain('mobile preview exchange request');
        // The auth events bootstrap mirrors the schema (`syncTopics` only; the legacy
        // `topic` is gone from both) and there is no tolerated drift left.
        expect(output).toContain('auth events bootstrap');
        expect(output).not.toContain('known-drift');
    });

    it('checks style child-flag parity when the backend seed is present', () => {
        if (output.includes('SKIP: backend style seed not found')) {
            expect(output).toContain('RESULT: OK');
            return;
        }
        expect(output).toMatch(/OK:\s+style child-flag "link"/);
        expect(output).toMatch(/OK:\s+style child-flag "radio"/);
    });
});

describe('style child-flag parity (F539)', () => {
    const registry = {
        link: false,
        radio: false,
        grid: true,
    };

    const cleanStylesSql = [
        "-- seed",
        "INSERT INTO `styles` (`id`, `name`, `id_style_groups`, `id_render_target`, `description`, `can_have_children`) VALUES",
        "(18, 'link', 8, 182, 'a link', 0),",
        "(103, 'radio', 14, 182, 'a radio', 0),",
        "(91, 'grid', 14, 182, 'a grid', 0);",
    ].join('\n');

    const cleanRelationshipsSql = [
        "INSERT INTO `rel_styles_allowed_relationships` (`id_parent_style`, `id_child_style`) VALUES",
        "(91, 92);",
    ].join('\n');

    it('passes when canHaveChildren:false styles are seeded as leaf styles', () => {
        const result = checkChildFlagParity(registry, cleanStylesSql, cleanRelationshipsSql);
        expect(result.drift).toBe(false);
        expect(result.lines.some((line: string) => line.startsWith('DRIFT:'))).toBe(false);
        expect(result.lines.some((line: string) => /OK:.*style child-flag "link"/.test(line))).toBe(true);
        expect(result.lines.some((line: string) => /OK:.*style child-flag "radio"/.test(line))).toBe(true);
    });

    it('fails and names the style when link is seeded with can_have_children=1', () => {
        const violatingStylesSql = cleanStylesSql.replace(
            "(18, 'link', 8, 182, 'a link', 0),",
            "(18, 'link', 8, 182, 'a link', 1),",
        );
        const result = checkChildFlagParity(registry, violatingStylesSql, cleanRelationshipsSql);
        expect(result.drift).toBe(true);
        expect(result.lines.some((line: string) =>
            line.startsWith('DRIFT:') && line.includes('"link"') && line.includes('can_have_children=1'),
        )).toBe(true);
    });

    it('fails when a leaf registry style has allowed-children rows', () => {
        const violatingRelationshipsSql = [
            "INSERT INTO `rel_styles_allowed_relationships` (`id_parent_style`, `id_child_style`) VALUES",
            "(18, 8),",
            "(91, 92);",
        ].join('\n');
        const result = checkChildFlagParity(registry, cleanStylesSql, violatingRelationshipsSql);
        expect(result.drift).toBe(true);
        expect(result.lines.some((line: string) =>
            line.startsWith('DRIFT:') && line.includes('"link"') && line.includes('allowed children'),
        )).toBe(true);
    });

    it('fails and names link when the violating styles row is last (ends with );)', () => {
        const violatingStylesSql = [
            "-- seed",
            "INSERT INTO `styles` (`id`, `name`, `id_style_groups`, `id_render_target`, `description`, `can_have_children`) VALUES",
            "(103, 'radio', 14, 182, 'a radio', 0),",
            "(91, 'grid', 14, 182, 'a grid', 0),",
            "(18, 'link', 8, 182, 'a link', 1);",
        ].join('\n');
        const result = checkChildFlagParity(registry, violatingStylesSql, cleanRelationshipsSql);
        expect(result.drift).toBe(true);
        expect(result.lines.some((line: string) =>
            line.startsWith('DRIFT:') && line.includes('"link"') && line.includes('can_have_children=1'),
        )).toBe(true);
    });

    it('fails when the violating allowed-children row for link is last', () => {
        const violatingRelationshipsSql = [
            "INSERT INTO `rel_styles_allowed_relationships` (`id_parent_style`, `id_child_style`) VALUES",
            "(91, 92),",
            "(18, 8);",
        ].join('\n');
        const result = checkChildFlagParity(registry, cleanStylesSql, violatingRelationshipsSql);
        expect(result.drift).toBe(true);
        expect(result.lines.some((line: string) =>
            line.startsWith('DRIFT:') && line.includes('"link"') && line.includes('allowed children'),
        )).toBe(true);
    });

    it('fails when a styles seed line starts with ( but does not parse', () => {
        const malformedStylesSql = [
            "-- seed",
            "INSERT INTO `styles` (`id`, `name`, `id_style_groups`, `id_render_target`, `description`, `can_have_children`) VALUES",
            "(18, 'link', 8, 182, 'a link', 0),",
            "(103, 'radio', 14, 182, 'a radio', 0),",
            "(not-a-row);",
            "(91, 'grid', 14, 182, 'a grid', 0);",
        ].join('\n');
        const result = checkChildFlagParity(registry, malformedStylesSql, cleanRelationshipsSql);
        expect(result.drift).toBe(true);
        expect(result.lines.some((line: string) =>
            line.startsWith('ERROR:') && line.includes('unparsable row') && line.includes('(not-a-row);'),
        )).toBe(true);
    });

    it('fails and names a registry style that the seed does not hold', () => {
        const stylesSqlWithoutRadio = [
            "-- seed",
            "INSERT INTO `styles` (`id`, `name`, `id_style_groups`, `id_render_target`, `description`, `can_have_children`) VALUES",
            "(18, 'link', 8, 182, 'a link', 0),",
            "(91, 'grid', 14, 182, 'a grid', 0);",
        ].join('\n');
        const result = checkChildFlagParity(registry, stylesSqlWithoutRadio, cleanRelationshipsSql);
        expect(result.drift).toBe(true);
        expect(result.lines.some((line: string) =>
            line.startsWith('DRIFT:') && line.includes('"radio"') && line.includes('absent from db/seed/styles.sql'),
        )).toBe(true);
    });
});
