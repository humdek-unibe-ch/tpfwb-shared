/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const here = path.dirname(fileURLToPath(import.meta.url));
const packageRoot = path.resolve(here, '../..');

describe('brand files (D297)', () => {
    it('icon.svg starts with the XML declaration', () => {
        const content = readFileSync(path.join(packageRoot, 'brand/icon.svg'), 'utf8');
        expect(content.slice(0, 5)).toBe('<?xml');
        expect(content.includes('<svg')).toBe(true);
    });

    it('icon-negative.svg starts with the XML declaration', () => {
        const content = readFileSync(path.join(packageRoot, 'brand/icon-negative.svg'), 'utf8');
        expect(content.slice(0, 5)).toBe('<?xml');
        expect(content.includes('<svg')).toBe(true);
    });

    it('package ships the brand folder', () => {
        const pkg = JSON.parse(readFileSync(path.join(packageRoot, 'package.json'), 'utf8')) as {
            files: string[];
        };
        expect(pkg.files).toContain('brand');
    });

    it('package exports both icon files', () => {
        const pkg = JSON.parse(readFileSync(path.join(packageRoot, 'package.json'), 'utf8')) as {
            exports: Record<string, string>;
        };
        expect(pkg.exports['./brand/icon.svg']).toBe('./brand/icon.svg');
        expect(pkg.exports['./brand/icon-negative.svg']).toBe('./brand/icon-negative.svg');
    });
});
