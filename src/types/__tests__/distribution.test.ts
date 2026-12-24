/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import type {
    AdvisoryFeed,
    CompatibilityRules,
    CoreRelease,
    MobilePreviewRelease,
    PluginRelease,
    RegistryIndex,
} from '../distribution';

const here = path.dirname(fileURLToPath(import.meta.url));
// In the TPF Workbench multi-repo dev layout the manager is a sibling checkout. Its
// example fixtures are the authoritative source for the distribution contracts,
// so we assert the shared types stay in parity against them.
const managerExamples = path.resolve(here, '../../../../tpfwb-manager/packages/schemas/examples');
const hasManager = existsSync(managerExamples);

function readExample(name: string): Record<string, unknown> {
    return JSON.parse(readFileSync(path.join(managerExamples, name), 'utf8')) as Record<string, unknown>;
}

/** Top-level required/optional keys + discriminant for each shared contract. */
const SPEC: Record<string, { required: string[]; optional?: string[]; kind?: string }> = {
    'registry-index.json': {
        required: ['schemaVersion', 'requiresManager', 'publishedAt', 'baseUrl', 'publisher', 'core', 'frontend', 'scheduler', 'worker', 'mobilePreview', 'plugins'],
        optional: ['advisoriesUrl', 'compatibilityUrl', 'trustedKeysUrl'],
    },
    'core-release.json': {
        kind: 'tpfwb-core-release',
        required: ['kind', 'id', 'version', 'channel', 'releasedAt', 'minimumDirectUpgradeFrom', 'pluginApiVersion', 'backend', 'worker', 'scheduler', 'frontendCompatibility', 'database', 'security'],
        optional: ['runtime', 'artifacts', 'blocked'],
    },
    'frontend-release.json': {
        kind: 'tpfwb-frontend-release',
        required: ['kind', 'id', 'version', 'channel', 'image', 'digest', 'backendCompatibility', 'security'],
        optional: ['builtFrom', 'blocked'],
    },
    'scheduler-release.json': {
        kind: 'tpfwb-scheduler-release',
        required: ['kind', 'id', 'version', 'channel', 'image', 'digest', 'backendCompatibility', 'security'],
        optional: ['builtFrom', 'blocked'],
    },
    'worker-release.json': {
        kind: 'tpfwb-worker-release',
        required: ['kind', 'id', 'version', 'channel', 'image', 'digest', 'backendCompatibility', 'security'],
        optional: ['builtFrom', 'blocked'],
    },
    'instance-manifest.json': {
        required: ['manifestVersion', 'instanceId', 'displayName', 'domain', 'mode', 'createdAt', 'updatedAt', 'registry', 'versions', 'images', 'routing', 'installedPlugins'],
        optional: ['resources', 'backupSchedule', 'envOverrides'],
    },
    'instance-lock.json': {
        required: ['lockfileVersion', 'generatedAt', 'registry', 'core', 'services', 'plugins'],
        optional: ['operationId'],
    },
    'server-inventory.json': {
        required: ['inventoryVersion', 'serverId', 'manager', 'proxy', 'instances'],
    },
    'backup-manifest.json': {
        required: ['backupManifestVersion', 'backupId', 'instanceId', 'createdAt', 'mode', 'origin', 'tpfwbVersion', 'migrationVersion', 'plugins', 'includedAreas', 'files'],
    },
    'update-preflight.json': {
        required: ['preflightVersion', 'status', 'instanceId', 'currentVersion', 'targetVersion', 'checks', 'options', 'database', 'rollback'],
    },
    'trusted-keys.json': {
        required: ['schemaVersion', 'keys'],
    },
};

describe.runIf(hasManager)('distribution contract parity with manager fixtures', () => {
    for (const [file, spec] of Object.entries(SPEC)) {
        it(`shared type stays in parity with ${file}`, () => {
            const obj = readExample(file);
            // Forward parity: every shared-required key is emitted by the manager.
            for (const k of spec.required) expect(obj, `missing required key "${k}"`).toHaveProperty(k);
            // Reverse parity: the manager never emits a key the shared type lacks.
            const allowed = [...spec.required, ...(spec.optional ?? [])];
            for (const k of Object.keys(obj)) {
                expect(allowed, `manager fixture key "${k}" is missing from the shared type`).toContain(k);
            }
            if (spec.kind) expect(obj.kind).toBe(spec.kind);
        });
    }
});

// Always-on compile-time parity: the fixture-less contracts must remain usable.
describe('distribution contracts compile and are usable', () => {
    it('types a registry index and core release', () => {
        const index: RegistryIndex = {
            schemaVersion: '1.0',
            requiresManager: '>=0.1.0',
            publishedAt: '2026-06-05T12:00:00Z',
            baseUrl: 'https://example/',
            publisher: { name: 'TPF Workbench', url: 'https://example/' },
            core: [{ id: 'tpfwb-core-0.1.0', version: '0.1.0', channel: 'stable', releaseUrl: 'releases/core/x.json' }],
            frontend: [],
            scheduler: [],
            worker: [],
            mobilePreview: [],
            plugins: [],
        };
        const core: CoreRelease = {
            kind: 'tpfwb-core-release',
            id: 'tpfwb-core-0.1.0',
            version: '0.1.0',
            channel: 'stable',
            releasedAt: '2026-06-01T00:00:00Z',
            minimumDirectUpgradeFrom: '0.1.0',
            pluginApiVersion: '0.1.0',
            backend: { image: 'b', digest: 'sha256:1' },
            worker: { image: 'w', digest: 'sha256:2' },
            scheduler: { image: 's', digest: 'sha256:3' },
            frontendCompatibility: { requiredFrontendRange: '>=0.1.0 <0.2.0' },
            database: { migrationRange: 'A..B', destructive: false, requiresBackup: true, manualConfirmationRequired: false },
            security: { signature: 'sig', keyId: 'tpfwb-dev-fixture' },
        };
        expect(index.core[0]?.version).toBe('0.1.0');
        expect(core.kind).toBe('tpfwb-core-release');
        // Plan invariant: no automatic rollback is promised after destructive migrations.
    });

    it('types a plugin release, advisory feed, and compatibility rules (no manager fixture)', () => {
        const plugin: PluginRelease = {
            kind: 'tpfwb-plugin-release',
            id: 'surveyjs',
            version: '0.1.0',
            channel: 'stable',
            official: true,
            compatibility: { core: '>=0.1.0 <0.2.0', pluginApi: '0.1.0' },
            artifacts: { manifestUrl: 'm', archiveUrl: 'a', sha256: 'sha256:0' },
            security: { signature: 'sig', keyId: 'tpfwb-dev-fixture' },
        };
        const advisories: AdvisoryFeed = {
            schemaVersion: '1.0',
            advisories: [
                {
                    id: 'TPFWB-2026-0001',
                    severity: 'high',
                    affected: [{ kind: 'core', versions: '<0.1.1' }],
                    fixed: [{ kind: 'core', version: '0.1.1' }],
                    recommendedAction: 'Update to 0.1.1.',
                    blocked: true,
                },
            ],
        };
        const compatibility: CompatibilityRules = {
            schemaVersion: '1.0',
            rules: [
                {
                    tpfwb: '>=0.1.0 <0.2.0',
                    runtime: {
                        mysql: { supportedVersions: '8.x', recommendedImage: 'mysql:8.4' },
                        redis: { supportedVersions: '>=8 <9', recommendedImage: 'redis:8.8' },
                        mercure: { supportedVersions: '>=1.1 <2', recommendedImage: 'dunglas/mercure:v1.1.9' },
                    },
                },
            ],
        };
        expect(plugin.official).toBe(true);
        expect(advisories.advisories[0]?.blocked).toBe(true);
        expect(compatibility.rules[0]?.runtime.mysql.recommendedImage).toBe('mysql:8.4');
    });

    it('types a mobile-preview release with bundled plugins + renderer version', () => {
        const preview: MobilePreviewRelease = {
            kind: 'tpfwb-mobile-preview-release',
            id: 'tpfwb-mobile-preview-0.2.0',
            version: '0.2.0',
            channel: 'stable',
            image: 'ghcr.io/humdek-unibe-ch/tpfwb-mobile-preview:0.2.0',
            digest: 'sha256:abc',
            backendCompatibility: { requiredCoreRange: '>=0.1.0 <0.2.0', requiredApiVersion: '0.1.0' },
            mobileRendererVersion: '0.1.0',
            bundledPlugins: [
                {
                    id: 'tpfwb-pl-survey_js',
                    version: '0.2.23',
                    mobilePackage: '@tpfwb/pl-survey_js-mobile',
                    mobilePackageVersion: '0.2.23',
                },
            ],
            security: { signature: 'sig', keyId: 'tpfwb-dev-fixture' },
        };
        // Index can carry the additive mobilePreview ref array; a plugin can
        // declare the additive compatibility.mobile axis.
        const index: RegistryIndex = {
            schemaVersion: '1.1',
            requiresManager: '>=0.1.0',
            publishedAt: '2026-06-23T12:00:00Z',
            baseUrl: 'https://example/',
            publisher: { name: 'TPF Workbench', url: 'https://example/' },
            core: [],
            frontend: [],
            scheduler: [],
            worker: [],
            plugins: [],
            mobilePreview: [
                { id: preview.id, version: preview.version, channel: 'stable', releaseUrl: 'releases/mobile-preview/x.json' },
            ],
        };
        const plugin: PluginRelease = {
            kind: 'tpfwb-plugin-release',
            id: 'tpfwb-pl-survey_js',
            version: '0.2.23',
            channel: 'stable',
            official: true,
            compatibility: { core: '>=0.1.0 <0.2.0', pluginApi: '0.1.0', mobile: '>=0.1.0 <0.2.0' },
            artifacts: { manifestUrl: 'm', archiveUrl: 'a', sha256: 'sha256:0' },
            security: { signature: 'sig', keyId: 'tpfwb-dev-fixture' },
        };
        expect(preview.bundledPlugins[0]?.mobilePackage).toBe('@tpfwb/pl-survey_js-mobile');
        expect(preview.mobileRendererVersion).toBe('0.1.0');
        expect(index.mobilePreview?.[0]?.version).toBe('0.2.0');
        expect(plugin.compatibility.mobile).toBe('>=0.1.0 <0.2.0');
    });
});
