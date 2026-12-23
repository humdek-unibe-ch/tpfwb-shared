/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/
/**
 * Compile-time contract of the translation workbench (brief C3, C4, C5, C6, C12
 * and C13). Assignments without casts fail `npm run typecheck` when a type
 * drifts from the JSON examples; runtime asserts keep the file a real test.
 */
import { describe, expect, expectTypeOf, it } from 'vitest';
import { API_VERSION_PREFIX, ENDPOINTS } from '../../../api/endpoints';
import type { TDataRevisionSource, TRevisionHistoryKind } from '../revisions';
import type {
    ITranslationEntriesResponse,
    ITranslationImportPreview,
    ITranslationSaveRequest,
    ITranslationSaveResponse,
    ITranslationSummary,
    ITranslationUnpublishedResponse,
    ITranslationVariablesRef,
    TQueuedJobsChoice,
    TTranslationKind,
    TTranslationRefusalReason,
} from '../translations';

describe('translation workbench contracts (C3–C6, C12, K1, K3)', () => {
    it('assigns the K1 entries JSON example without casts', () => {
        const data: ITranslationEntriesResponse = {
            language_id: 3,
            source_language_id: 2,
            total: 57,
            page: 1,
            per_page: 25,
            entries: [
                {
                    unit_id: 'page:94:section:240:text',
                    kind: 'page',
                    item_id: 94,
                    item_label: 'test',
                    context: 'test › 1796225941-text (section 240) › Text',
                    format: 'html',
                    field_type: 'textarea',
                    field_name: 'text',
                    variables: { context: 'section', id: 240 },
                    source: '<p>Coool</p>',
                    source_hash: '…',
                    target: null,
                    target_hash: '',
                    missing: true,
                    can_update: true,
                    locked_by: null,
                    expected_version: null,
                    page_id: 94,
                    context_page_ids: [],
                },
            ],
        };

        const entry = data.entries[0];
        expectTypeOf(entry.kind).toEqualTypeOf<TTranslationKind>();
        expect(entry.kind).toBe('page');
        expectTypeOf(entry.field_type).toEqualTypeOf<string>();
        expectTypeOf(entry.field_name).toEqualTypeOf<string | null>();
        expectTypeOf(entry.variables).toEqualTypeOf<ITranslationVariablesRef | null>();
        expect(entry.field_type).toBe('textarea');
        expect(entry.field_name).toBe('text');
        expect(entry.variables).toEqual({ context: 'section', id: 240 });
        expect(entry.missing).toBe(true);
        expect(entry.target).toBeNull();
    });

    it('assigns the C4 summary JSON example without casts', () => {
        const data: ITranslationSummary = {
            default_language_id: 2,
            languages: [
                {
                    language_id: 3,
                    locale: 'en-GB',
                    language: 'English',
                    kinds: [{ kind: 'page', missing: 4, total: 52 }],
                },
            ],
        };

        expect(data.languages[0].kinds[0].missing).toBe(4);
        expectTypeOf(data.default_language_id).toEqualTypeOf<number>();
    });

    it('assigns the C5 save request and answer without casts', () => {
        const request: ITranslationSaveRequest = {
            language_id: 3,
            queued_jobs: 'apply_text',
            entries: [
                {
                    unit_id: 'page:12:section:45:text',
                    value: '<p>Welcome</p>',
                    source_hash: '9f86d0…',
                    seen_target_hash: '',
                    expected_version: null,
                },
            ],
        };

        const response: ITranslationSaveResponse = {
            saved: 1,
            unchanged: 0,
            refused: 1,
            results: [
                { unit_id: 'page:12:section:45:text', status: 'saved' },
                {
                    unit_id: 'action:7:block_a.job_b.notification.subject',
                    status: 'refused',
                    reason: 'queued_jobs_choice_required',
                },
            ],
            actions_with_queued_jobs: [
                { action_id: 7, name: 'Diary reminder', queued: 14 },
            ],
        };

        expectTypeOf(request.queued_jobs).toEqualTypeOf<TQueuedJobsChoice | undefined>();
        expect(response.results[1].reason).toBe('queued_jobs_choice_required');
        expect(response.actions_with_queued_jobs[0].queued).toBe(14);
    });

    it('assigns the C6 unpublished JSON example without casts', () => {
        const data: ITranslationUnpublishedResponse = {
            pages: [
                {
                    page_id: 12,
                    keyword: 'home',
                    title: 'Home',
                    languages: [3, 4],
                    changed_units: 5,
                    can_publish: true,
                    locked_by: null,
                },
            ],
        };

        expect(data.pages[0].changed_units).toBe(5);
        expectTypeOf(data.pages[0].languages).toEqualTypeOf<number[]>();
    });

    it('assigns the C12 import preview JSON example without casts', () => {
        const data: ITranslationImportPreview = {
            language_id: 3,
            format: 'xliff',
            counts: {
                new: 0,
                changed: 0,
                unchanged: 0,
                source_changed: 0,
                target_changed: 0,
                refused: 0,
            },
            lines: [
                {
                    unit_id: 'page:12:section:45:text',
                    status: 'changed',
                    reason: null,
                    item_label: 'home',
                    context: 'home › hero › Text',
                    current_target: 'Welcome',
                    new_target: 'Welcome home',
                },
                {
                    unit_id: 'page:94:section:240:text',
                    status: 'refused',
                    reason: 'tags_mismatch',
                    item_label: 'test',
                    context: 'test › Text',
                    current_target: '<p>Coool</p>',
                    new_target: 'broken',
                },
            ],
            lines_truncated: false,
            actions_with_queued_jobs: [],
        };

        expect(data.format).toBe('xliff');
        expect(data.lines[0].status).toBe('changed');
        expect(data.lines[1].reason).toBe('tags_mismatch');
        expect(data.lines_truncated).toBe(false);
    });

    it('lists the refusal reasons a save or import can answer with', () => {
        const reasons: TTranslationRefusalReason[] = [
            'no_right',
            'not_found',
            'page_locked',
            'source_changed',
            'target_changed',
            'stale_version',
            'invalid_value',
            'queued_jobs_choice_required',
            'tags_mismatch',
            'variables_mismatch',
        ];

        expect(new Set(reasons).size).toBe(reasons.length);
    });
});

describe('revision door and history kind unions (C13)', () => {
    it('accepts translation as a record revision door', () => {
        const door: TDataRevisionSource = 'translation';
        expect(door).toBe('translation');
    });

    it('accepts navigation_item as a history kind', () => {
        const kind: TRevisionHistoryKind = 'navigation_item';
        expect(kind).toBe('navigation_item');
    });
});

describe('ENDPOINTS.ADMIN_TRANSLATIONS and ADMIN_NAVIGATION (C13)', () => {
    it('exposes the workbench and menu history routes', () => {
        expect(ENDPOINTS.ADMIN_TRANSLATIONS.ENTRIES).toBe(
            `${API_VERSION_PREFIX}/admin/translations/entries`,
        );
        expect(ENDPOINTS.ADMIN_TRANSLATIONS.SUMMARY).toBe(
            `${API_VERSION_PREFIX}/admin/translations/summary`,
        );
        expect(ENDPOINTS.ADMIN_TRANSLATIONS.UNPUBLISHED).toBe(
            `${API_VERSION_PREFIX}/admin/translations/unpublished`,
        );
        expect(ENDPOINTS.ADMIN_TRANSLATIONS.EXPORT).toBe(
            `${API_VERSION_PREFIX}/admin/translations/export`,
        );
        expect(ENDPOINTS.ADMIN_TRANSLATIONS.IMPORT_PREVIEW).toBe(
            `${API_VERSION_PREFIX}/admin/translations/import/preview`,
        );
        expect(ENDPOINTS.ADMIN_TRANSLATIONS.IMPORT_APPLY).toBe(
            `${API_VERSION_PREFIX}/admin/translations/import/apply`,
        );
        expect(ENDPOINTS.ADMIN_NAVIGATION.ITEM_HISTORY(9)).toBe(
            `${API_VERSION_PREFIX}/admin/navigation/items/9/history`,
        );
    });
});
