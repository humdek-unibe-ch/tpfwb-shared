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
import { SYSTEM_TEXT_DEFAULTS } from '../../src/texts/systemTexts.generated';

/**
 * The generated defaults must follow the backend catalogue: `--check` fails as soon as one default of the backend file
 * changes. The catalogue is copied from the sibling backend checkout; without one (the publish job), it is rebuilt
 * from the generated file itself, which holds the same web and mobile defaults.
 */
const SCRIPT = path.resolve(process.cwd(), 'scripts/generate-system-texts.mjs');
const BACKEND_CATALOGUE = path.resolve(process.cwd(), '../tpfwb-backend/docs/reference/system-texts.json');

interface ICatalogueText {
    key: string;
    audience: string;
    defaults: Record<string, string>;
}

function catalogue(): { version: number; texts: ICatalogueText[] } {
    if (existsSync(BACKEND_CATALOGUE)) {
        return JSON.parse(readFileSync(BACKEND_CATALOGUE, 'utf8')) as { version: number; texts: ICatalogueText[] };
    }
    return {
        version: 1,
        texts: Object.entries(SYSTEM_TEXT_DEFAULTS).map(([key, text]) => ({
            key,
            audience: key.split('.')[0],
            defaults: { 'en-GB': text },
        })),
    };
}

const folders: string[] = [];

function backendWith(texts: ICatalogueText[] | null): string {
    const folder = mkdtempSync(path.join(os.tmpdir(), 'tpfwb-system-texts-'));
    folders.push(folder);
    if (texts !== null) {
        mkdirSync(path.join(folder, 'docs', 'reference'), { recursive: true });
        writeFileSync(
            path.join(folder, 'docs', 'reference', 'system-texts.json'),
            JSON.stringify({ version: 1, texts }),
        );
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

describe('generate-system-texts --check', () => {
    it('passes on an unchanged copy of the backend file', () => {
        const result = runCheck(backendWith(catalogue().texts));
        expect(result.output).toContain('OK: system texts are up to date.');
        expect(result.status).toBe(0);
    });

    it('check fails on a changed backend file', () => {
        const texts = catalogue().texts;
        const changed = texts.find((text) => text.key === 'web.form_list.add');
        expect(changed).toBeDefined();
        changed!.defaults['en-GB'] = 'Add a new entry';

        const result = runCheck(backendWith(texts));
        expect(result.output).toContain('system texts are stale: run npm run generate:texts');
        expect(result.status).toBe(1);
    });

    it('skips when the backend file is missing', () => {
        const result = runCheck(backendWith(null));
        expect(result.output).toContain('SKIP: system text catalogue not found');
        expect(result.status).toBe(0);
    });
});
