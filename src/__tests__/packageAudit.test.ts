/*
 * SPDX-FileCopyrightText: 2026 Humdek, University of Bern
 * SPDX-License-Identifier: MPL-2.0
 */

import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const SCRIPT = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    '../../.github/actions/package-audit/package-audit.mjs',
);

function utcDateOffset(days: number): string {
    const date = new Date();
    date.setUTCDate(date.getUTCDate() + days);
    return date.toISOString().slice(0, 10);
}

function npmReport(severity: string): string {
    return JSON.stringify({
        vulnerabilities: {
            demo: {
                name: 'demo',
                severity,
                via: [
                    {
                        source: 1,
                        name: 'demo',
                        dependency: 'demo',
                        title: 'demo hole',
                        url: 'https://github.com/advisories/GHSA-aaaa-bbbb-cccc',
                        severity,
                    },
                ],
            },
        },
    });
}

function runAudit(args: string[]): { status: number | null; output: string } {
    const result = spawnSync(process.execPath, [SCRIPT, ...args], { encoding: 'utf8' });
    return {
        status: result.status,
        output: `${result.stdout ?? ''}${result.stderr ?? ''}`,
    };
}

function writeTemp(name: string, contents: string): string {
    const dir = mkdtempSync(path.join(tmpdir(), 'package-audit-'));
    const file = path.join(dir, name);
    writeFileSync(file, contents, 'utf8');
    return file;
}

describe('package-audit', () => {
    it('a high hole fails', () => {
        const report = writeTemp('npm.json', npmReport('high'));
        const exceptions = writeTemp('exceptions.json', '[]');
        const result = runAudit([
            '--manager', 'npm',
            '--directory', '.',
            '--exceptions', exceptions,
            '--report', report,
        ]);
        expect(result.status).toBe(1);
        expect(result.output).toContain('high demo:');
        expect(result.output).toContain('GHSA-aaaa-bbbb-cccc');
    });

    it('a moderate hole passes', () => {
        const report = writeTemp('npm.json', npmReport('moderate'));
        const exceptions = writeTemp('exceptions.json', '[]');
        const result = runAudit([
            '--manager', 'npm',
            '--directory', '.',
            '--exceptions', exceptions,
            '--report', report,
        ]);
        expect(result.status).toBe(0);
    });

    it('an exception covers it', () => {
        const report = writeTemp('npm.json', npmReport('high'));
        const exceptions = writeTemp('exceptions.json', JSON.stringify([
            {
                id: 'GHSA-aaaa-bbbb-cccc',
                package: 'demo',
                reason: 'not reached',
                until: utcDateOffset(1),
            },
        ]));
        const result = runAudit([
            '--manager', 'npm',
            '--directory', '.',
            '--exceptions', exceptions,
            '--report', report,
        ]);
        expect(result.status).toBe(0);
    });

    it('an expired exception fails', () => {
        const report = writeTemp('npm.json', npmReport('high'));
        const exceptions = writeTemp('exceptions.json', JSON.stringify([
            {
                id: 'GHSA-aaaa-bbbb-cccc',
                package: 'demo',
                reason: 'not reached',
                until: utcDateOffset(-1),
            },
        ]));
        const result = runAudit([
            '--manager', 'npm',
            '--directory', '.',
            '--exceptions', exceptions,
            '--report', report,
        ]);
        expect(result.status).toBe(1);
        expect(result.output).toContain('remove or renew: GHSA-aaaa-bbbb-cccc');
    });

    it('an exception without a reason is refused', () => {
        const report = writeTemp('npm.json', npmReport('high'));
        const exceptions = writeTemp('exceptions.json', JSON.stringify([
            {
                id: 'GHSA-aaaa-bbbb-cccc',
                package: 'demo',
                until: utcDateOffset(1),
            },
        ]));
        const result = runAudit([
            '--manager', 'npm',
            '--directory', '.',
            '--exceptions', exceptions,
            '--report', report,
        ]);
        expect(result.status).toBe(2);
    });

    it('composer: no severity counts as high', () => {
        const report = writeTemp('composer.json', JSON.stringify({
            advisories: {
                demo: [
                    {
                        advisoryId: 'PKSA-demo',
                        packageName: 'demo',
                        title: 'demo hole',
                        link: 'https://github.com/advisories/GHSA-aaaa-bbbb-cccc',
                        severity: null,
                    },
                ],
            },
        }));
        const exceptions = writeTemp('exceptions.json', '[]');
        const result = runAudit([
            '--manager', 'composer',
            '--directory', '.',
            '--exceptions', exceptions,
            '--report', report,
        ]);
        expect(result.status).toBe(1);
    });

    it.each([
        ['npm', { message: 'connect ECONNREFUSED', error: { summary: '', detail: '' } }],
        ['npm', { error: { code: 'ENOLOCK', summary: 'This command requires an existing lockfile.' } }],
        ['composer', { message: 'failed' }],
    ])('an audit that did not run is refused (%s)', (manager, answer) => {
        const report = writeTemp('failed.json', JSON.stringify(answer));
        const exceptions = writeTemp('exceptions.json', '[]');
        const result = runAudit([
            '--manager', manager,
            '--directory', '.',
            '--exceptions', exceptions,
            '--report', report,
        ]);
        expect(result.status).toBe(2);
        expect(result.output).toContain(`${manager} audit did not run`);
    });

    it('a report without holes passes', () => {
        const exceptions = writeTemp('exceptions.json', '[]');
        for (const [manager, answer] of [['npm', { vulnerabilities: {} }], ['composer', { advisories: [] }]] as const) {
            const report = writeTemp('clean.json', JSON.stringify(answer));
            const result = runAudit(['--manager', manager, '--directory', '.', '--exceptions', exceptions, '--report', report]);
            expect(result.status, manager).toBe(0);
        }
    });

    it('an answer that is no JSON is refused', () => {
        const report = writeTemp('npm.txt', 'npm error');
        const exceptions = writeTemp('exceptions.json', '[]');
        const result = runAudit([
            '--manager', 'npm',
            '--directory', '.',
            '--exceptions', exceptions,
            '--report', report,
        ]);
        expect(result.status).toBe(2);
    });
});
