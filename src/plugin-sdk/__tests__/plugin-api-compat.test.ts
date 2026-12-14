/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/
/**
 * F332 / F363: a bare pluginApiVersion is a minimum within the same major,
 * including the patch. Mirrors backend
 * `PluginCompatibilityTest::testABarePluginApiVersionIsAMinimumWithinTheMajor`
 * (P4-A6 / P5-A3).
 */

import { describe, expect, it } from 'vitest';

import {
    PLUGIN_API_VERSION,
    assertPluginApiVersion,
    isPluginApiCompatible,
} from '../version';

describe('PLUGIN_API_VERSION 0.1.0', () => {
    it('advertises 0.1.0', () => {
        expect(PLUGIN_API_VERSION).toBe('0.1.0');
    });
});

describe('isPluginApiCompatible — bare version is a minimum including the patch (F332)', () => {
    it.each([
        { host: '0.3.0', declared: '0.3.0', ok: true },
        { host: '0.3.0', declared: '0.2.0', ok: true },
        { host: '0.3.0', declared: '0.2.9', ok: true },
        { host: '0.3.0', declared: '0.3.1', ok: false },
        { host: '0.3.0', declared: '0.4.0', ok: false },
        { host: '0.3.0', declared: '1.0.0', ok: false },
        { host: '0.3.1', declared: '0.3.0', ok: true },
        { host: '0.3.1', declared: '0.3.1', ok: true },
        { host: '0.3.1', declared: '0.3.2', ok: false },
        { host: '0.4.0', declared: '0.4.0', ok: true },
        { host: '0.4.0', declared: '0.3.0', ok: true },
        { host: '0.4.0', declared: '0.4.1', ok: false },
        { host: '0.5.0', declared: '0.5.0', ok: true },
        { host: '0.5.0', declared: '0.4.0', ok: true },
        { host: '0.5.0', declared: '0.5.1', ok: false },
        { host: '0.6.0', declared: '0.6.0', ok: true },
        { host: '0.6.0', declared: '0.5.0', ok: true },
        { host: '0.6.0', declared: '0.6.1', ok: false },
    ])('host $host vs plugin $declared → $ok', ({ host, declared, ok }) => {
        expect(isPluginApiCompatible(declared, host)).toBe(ok);
    });

    it('accepts a two-part floor as patch 0', () => {
        expect(isPluginApiCompatible('0.2', '0.3.0')).toBe(true);
        expect(isPluginApiCompatible('0.4', '0.3.0')).toBe(false);
    });

    it('keeps range semantics for an explicit range', () => {
        expect(isPluginApiCompatible('^0.3.0', '0.3.1')).toBe(true);
        expect(isPluginApiCompatible('^0.3.0', '0.4.0')).toBe(false);
        expect(isPluginApiCompatible('>=0.2.0', '0.3.0')).toBe(true);
    });
});

describe('assertPluginApiVersion', () => {
    it('accepts a plugin that needs at most the host version', () => {
        expect(() => assertPluginApiVersion('0.1.0')).not.toThrow();
        expect(() => assertPluginApiVersion('0.0.9')).not.toThrow();
    });

    it('refuses a plugin that needs a higher patch or minor (0.1.1 on host 0.1.0)', () => {
        expect(() => assertPluginApiVersion('0.1.1')).toThrow(/host SDK too old/);
        expect(() => assertPluginApiVersion('0.2.0')).toThrow(/host SDK too old/);
    });

    it('refuses a different major', () => {
        expect(() => assertPluginApiVersion('1.0.0')).toThrow(/incompatible pluginApiVersion/);
    });
});
