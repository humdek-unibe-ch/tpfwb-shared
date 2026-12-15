/*
 * SPDX-FileCopyrightText: 2026 Humdek, University of Bern
 * SPDX-License-Identifier: MPL-2.0
 */

import { afterAll, describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { PERMISSIONS } from '../../src/types/permissions.generated';

/**
 * The generated permissions must follow the backend catalogue: `--check` fails as soon as one
 * heading of the backend page changes. The catalogue is copied from the sibling backend checkout;
 * without one (the publish job), it is rebuilt from the generated file itself.
 */
const SCRIPT = path.resolve(process.cwd(), 'scripts/generate-permissions.mjs');
const BACKEND_CATALOGUE = path.resolve(process.cwd(), '../tpfwb-backend/docs/reference/permissions.md');

function catalogueMarkdown(): string {
    if (existsSync(BACKEND_CATALOGUE)) {
        return readFileSync(BACKEND_CATALOGUE, 'utf8');
    }
    const names = Object.values(PERMISSIONS).sort();
    return names.map((name) => `## \`${name}\`\n\n`).join('');
}

const folders: string[] = [];

function backendWith(markdown: string | null): string {
    const folder = mkdtempSync(path.join(os.tmpdir(), 'tpfwb-permissions-'));
    folders.push(folder);
    if (markdown !== null) {
        mkdirSync(path.join(folder, 'docs', 'reference'), { recursive: true });
        writeFileSync(path.join(folder, 'docs', 'reference', 'permissions.md'), markdown);
    }
    return folder;
}

function runCheck(backendDir: string): { status: number; output: string } {
    try {
        const output = execFileSync('node', [SCRIPT, '--check'], {
            encoding: 'utf8',
            env: { ...process.env, TPFWB_BACKEND_DIR: backendDir },
            stdio: 'pipe',
        });
        return { status: 0, output };
    } catch (err: unknown) {
        const e = err as { status?: number; stdout?: string; stderr?: string };
        return { status: e.status ?? 1, output: `${e.stdout ?? ''}${e.stderr ?? ''}` };
    }
}

afterAll(() => {
    for (const folder of folders) {
        rmSync(folder, { recursive: true, force: true });
    }
});

describe('generate-permissions --check', () => {
    it('is fresh', () => {
        const result = runCheck(backendWith(catalogueMarkdown()));
        expect(result.output).toContain('OK: permissions are up to date.');
        expect(result.status).toBe(0);
    });

    it('fails when the backend page changes', () => {
        const result = runCheck(backendWith(`${catalogueMarkdown()}\n## \`qa.extra\`\n\n`));
        expect(result.output).toContain('permissions are stale: run npm run generate:permissions');
        expect(result.status).toBe(1);
    });
});
