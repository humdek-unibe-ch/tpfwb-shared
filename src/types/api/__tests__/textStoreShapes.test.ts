/*
 * SPDX-FileCopyrightText: 2026 Humdek, University of Bern
 * SPDX-License-Identifier: MPL-2.0
 */
/**
 * The text store answers (task `2026-12-04-text-store`, brief 3.3 and `contract.md`) as typed constants.
 *
 * The assignments are the test: a member the types do not have, or a wrong type, fails `tsc -p tsconfig.eslint.json`
 * (`npm run typecheck` runs that program after `tsc --noEmit`). The `expect` lines keep the examples honest at run time too. The
 * examples' `meta: {}` is written out with `version` and `timestamp`, which every answer carries.
 */
import { describe, expect, it } from 'vitest';
import type {
    IActionBundle,
    IActionBundleImportResult,
    IApiError,
    IAssetBundle,
    IAssetImportResult,
    IAssetTranslation,
    IBaseApiResponse,
    IBundleFormatRefusal,
    IBundleImportRefusal,
    IGlobalTextsResponse,
    IGlobalTextsSaveRequest,
    INavigationItemTranslation,
    INavigationSettingsTranslation,
    ISectionBundle,
    ISystemTextsAdminResponse,
    ISystemTextsApiResponse,
    ISystemTextsSaveRequest,
    TRevisionHistoryKind,
    TTranslationKind,
} from '../index';
import type { ISelectStyle, IStyleMark } from '../../styles/forms';

/** The 3.3 select example as `contract.md` P1 records the served node: `options.content` is a JSON string. */
const select: Pick<ISelectStyle, 'style_name' | 'options'> = {
    style_name: 'select',
    options: { content: '[{"value":"open","label":"Offen"},{"value":"closed","label":"Geschlossen"}]' },
};

const marks: IStyleMark[] = [{ value: 10, label: 'Wenig' }, { value: 90 }];

const meta = { version: 'v1', timestamp: '2026-12-09T10:00:00+00:00' };

const systemTexts: ISystemTextsApiResponse = {
    status: 200,
    message: 'OK',
    error: null,
    logged_in: false,
    meta,
    data: { language_id: 2, texts: { 'web.form_list.add': 'Eintrag hinzufügen' } },
};

const refusedLogin: IApiError = {
    status: 401,
    message: 'Ungültige Anmeldedaten',
    error: 'invalid_credentials',
    logged_in: false,
    meta: { ...meta, message_key: 'server.auth.invalid_credentials' },
    data: null,
};

const sectionBundle: ISectionBundle = {
    format: 'tpfwb/section-bundle',
    version: '3.0',
    exported_at: '2026-12-09T10:00:00+00:00',
    core_version: '0.1.44',
    sections: [
        {
            section_name: 'intro',
            style_name: 'select',
            properties: { css: 'px-4', options: [{ value: 'open' }, { value: 'closed' }] },
            texts: { label: { 'en-GB': 'Status', 'de-CH': 'Status' }, 'options.open': { 'en-GB': 'Open', 'de-CH': 'Offen' } },
            children: [],
        },
    ],
};

const refusedImport: IBaseApiResponse<IBundleImportRefusal> = {
    status: 400,
    message: 'The bundle cannot be imported',
    error: 'bundle_reference',
    logged_in: true,
    meta: { ...meta, message_key: null },
    data: {
        errors: [{ path: 'actions[0].config.trigger.table', code: 'bundle_reference', message: '@table:qa_feedback does not exist' }],
        warnings: [],
    },
};

const versionRefusal: IBundleFormatRefusal = {
    code: 'bundle_version',
    expected: '3.0',
    received: '2.0',
    detail: 'Only bundles of version "3.0" can be imported. Export the bundle again with this version.',
};

const actionBundle: IActionBundle = {
    format: 'tpfwb/action-bundle',
    version: '3.0',
    exported_at: '2026-12-09T10:00:00+00:00',
    core_version: '0.2.0',
    actions: [
        {
            name: 'qa_cc2_welcome',
            trigger: 'finished',
            table: '@table:qa_events_table',
            config: { blocks: [{ key: 'qacc2block00001', jobs: [] }] },
            texts: {
                'block_qacc2block00001.job_qacc2mailjob001.notification.subject': {
                    'de-CH': 'Willkommen im Programm',
                    'en-GB': 'Welcome to the programme',
                },
            },
        },
    ],
};

const actionImport: IActionBundleImportResult = { imported: 1, actions: [{ id: 112, name: 'qa_cc2_welcome' }], warnings: [] };

const assetBundle: IAssetBundle = {
    format: 'tpfwb/asset-bundle',
    version: '3.0',
    exported_at: '2026-12-09T10:00:00+00:00',
    core_version: '0.2.0',
    assets: [
        {
            uuid: '6cb42abc-a9df-4cca-b0b0-13ff21d19572',
            name: 'qa-cc2-alt',
            texts: { alt: { 'de-CH': 'QA Bild', 'en-GB': 'QA Picture' } },
            mime_type: 'image/png',
            extension: 'png',
            asset_type: 'Asset',
            groups: [],
            folder_path: [],
            bundle_path: 'files/qa-cc2-alt-6cb42abc.png',
        },
    ],
};

const assetImport: IAssetImportResult = {
    imported: 0,
    warnings: [{ path: 'assets[0]', code: 'already_present', message: 'Asset 6cb42abc exists on this install and was left as it is' }],
};

const assetAlt: IAssetTranslation[] = [
    { language_id: 1, locale: 'de-CH', alt: 'QA Bild' },
    { language_id: 2, locale: 'en-GB', alt: 'QA Picture' },
];

const itemTexts: INavigationItemTranslation[] = [
    { language_id: 1, locale: 'de-CH', label: 'QA Gruppe', description: 'QA Beschreibung', aria_label: 'QA Gruppe lesen' },
    { language_id: 2, locale: 'en-GB', label: 'QA Group', description: null, aria_label: null },
];

const logoAlt: INavigationSettingsTranslation[] = [{ language_id: 1, logo_alt: 'QA Logo DE' }];

const adminSystemTexts: ISystemTextsAdminResponse = {
    entries: [
        {
            key: 'web.form_list.add',
            group: 'web',
            plugin_id: null,
            format: 'text',
            placeholders: [],
            required_placeholders: [],
            values: [{ language_id: 2, locale: 'de-CH', value: 'Eintrag hinzufügen', source: 'shipped', override: null, override_hash: '' }],
        },
    ],
};

const saveSystemTexts: ISystemTextsSaveRequest = { entries: [{ key: 'web.form_list.add', language_id: 2, content: null, seen_hash: '' }] };

const globals: IGlobalTextsResponse = {
    entries: [{ key: 'brand', texts: [{ language_id: 1, locale: 'de-CH', content: 'Marke', content_hash: 'aa' }] }],
};

const saveGlobals: IGlobalTextsSaveRequest = { entries: [{ key: 'brand', language_id: 1, content: 'Marke', seen_hash: 'aa' }] };

const kinds: TTranslationKind[] = [
    'action',
    'asset',
    'global',
    'navigation_item',
    'navigation_settings',
    'page',
    'record',
    'resource',
    'section',
    'system',
];

const journalKinds: TRevisionHistoryKind[] = ['navigation_menu', 'navigation_settings', 'global_values'];

describe('text store shapes (brief 3.3, contract.md)', () => {
    it('types the 3.3 examples', () => {
        expect(JSON.parse(select.options?.content ?? '[]')).toEqual([
            { value: 'open', label: 'Offen' },
            { value: 'closed', label: 'Geschlossen' },
        ]);
        expect(marks[1].label).toBeUndefined();
        expect(systemTexts.data.texts['web.form_list.add']).toBe('Eintrag hinzufügen');
        expect(refusedLogin.meta?.message_key).toBe('server.auth.invalid_credentials');
        expect(sectionBundle.sections[0].texts['options.open']['de-CH']).toBe('Offen');
        expect(refusedImport.data.errors[0].code).toBe('bundle_reference');
    });

    it('types the contract shapes of part 2 and part 3', () => {
        expect(versionRefusal.expected).toBe('3.0');
        expect(actionBundle.actions[0].table).toBe('@table:qa_events_table');
        expect(actionImport.actions[0].id).toBe(112);
        expect(assetBundle.assets[0].texts.alt['en-GB']).toBe('QA Picture');
        expect(assetImport.warnings[0].code).toBe('already_present');
        expect(assetAlt).toHaveLength(2);
        expect(itemTexts[1].description).toBeNull();
        expect(logoAlt[0].logo_alt).toBe('QA Logo DE');
        expect(adminSystemTexts.entries[0].values[0].source).toBe('shipped');
        expect(saveSystemTexts.entries[0].content).toBeNull();
        expect(globals.entries[0].texts[0].content).toBe('Marke');
        expect(saveGlobals.entries).toHaveLength(1);
        expect(kinds).toHaveLength(10);
        expect(journalKinds).toContain('global_values');
    });
});
