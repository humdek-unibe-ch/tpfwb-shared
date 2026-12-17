/*
 * SPDX-FileCopyrightText: 2026 Humdek, University of Bern
 * SPDX-License-Identifier: MPL-2.0
 */

import { describe, expect, it } from 'vitest';
import { API_VERSION_PREFIX, ENDPOINTS } from '../endpoints';
import {
    buildPagesResolvePath,
    buildPagesResolveQuery,
    buildPagesResolveUrl,
    normalizePagesResolvePath,
} from '../pagesResolve';
import type {
    IForgotPasswordRequest,
    IResetPasswordRequest,
} from '../../types/api/auth';

/**
 * Contract coverage for the public auth endpoint catalog. The frontend and the
 * mobile app both build their password-recovery requests from these constants,
 * so a wrong/missing path silently breaks the cross-repo flow (issue #31). The
 * backend serves these under `/cms-api/v1/auth/...`.
 */
describe('ENDPOINTS.AUTH password recovery', () => {
    it('exposes the forgot-password endpoint at the backend path', () => {
        expect(ENDPOINTS.AUTH.FORGOT_PASSWORD).toBe(
            `${API_VERSION_PREFIX}/auth/forgot-password`,
        );
    });

    it('exposes the reset-password endpoint at the backend path', () => {
        expect(ENDPOINTS.AUTH.RESET_PASSWORD).toBe(
            `${API_VERSION_PREFIX}/auth/reset-password`,
        );
    });

    it('models the request DTOs with the backend-required fields', () => {
        const forgot: IForgotPasswordRequest = { email: 'qa.user@tpfwb.test' };
        const reset: IResetPasswordRequest = {
            token: 'qa-token',
            password: 'qa-password-123',
        };

        expect(Object.keys(forgot)).toEqual(['email']);
        expect(Object.keys(reset).sort()).toEqual(
            ['password', 'token'],
        );
    });
});

/**
 * The list routes are served by `FormListController`; the paths are the ones
 * `api_routes` seeds (`docs/reference/api/22-form-lists.md`).
 */
describe('ENDPOINTS.LISTS', () => {
    it('builds the state, history, comparison and restore routes of a record', () => {
        expect(ENDPOINTS.LISTS.STATE(311)).toBe(`${API_VERSION_PREFIX}/lists/311/state`);
        const record = '3f2b8c1e-9d4a-4b7e-8f21-0c6d5a4e3b19';
        expect(ENDPOINTS.LISTS.HISTORY(311, record)).toBe(`${API_VERSION_PREFIX}/lists/311/records/${record}/history`);
        expect(ENDPOINTS.LISTS.VERSION(311, record, 3)).toBe(`${API_VERSION_PREFIX}/lists/311/records/${record}/versions/3`);
        expect(ENDPOINTS.LISTS.COMPARE(311, record)).toBe(`${API_VERSION_PREFIX}/lists/311/records/${record}/compare`);
        expect(ENDPOINTS.LISTS.RESTORE(311, record)).toBe(`${API_VERSION_PREFIX}/lists/311/records/${record}/restore`);
    });

    it('builds the export address', () => {
        expect(ENDPOINTS.LISTS.EXPORT(311)).toMatch(/\/lists\/311\/export$/);
    });

    it('encodes the action id and the field key, the only free-text segments', () => {
        const record = '3f2b8c1e-9d4a-4b7e-8f21-0c6d5a4e3b19';
        expect(ENDPOINTS.LISTS.QUICK_ACTION(311, record, 'mark_done')).toBe(`${API_VERSION_PREFIX}/lists/311/records/${record}/actions/mark_done`);
        expect(ENDPOINTS.LISTS.QUICK_ACTION(311, record, 'a/b?c')).toBe(`${API_VERSION_PREFIX}/lists/311/records/${record}/actions/a%2Fb%3Fc`);
        expect(ENDPOINTS.LISTS.VERSION_FILE(311, record, 2, 'section_9/..')).toBe(
            `${API_VERSION_PREFIX}/lists/311/records/${record}/versions/2/files/section_9%2F..`,
        );
        expect(ENDPOINTS.LISTS.CURRENT_FILE(311, record, 'portrait')).toBe(
            `${API_VERSION_PREFIX}/lists/311/records/${record}/files/portrait`,
        );
    });
});

describe('ENDPOINTS.USERS.MANAGED (C6)', () => {
    it('exposes the managed-users picker path', () => {
        expect(ENDPOINTS.USERS.MANAGED).toBe(`${API_VERSION_PREFIX}/users/managed`);
    });
});

describe('ENDPOINTS.ADMIN_USERS timeline and test-clock (C7, C11)', () => {
    it('builds the timeline and test-clock routes', () => {
        expect(ENDPOINTS.ADMIN_USERS.TIMELINE(12)).toBe(
            `${API_VERSION_PREFIX}/admin/users/12/timeline`,
        );
        expect(ENDPOINTS.ADMIN_USERS.TEST_CLOCK(12)).toBe(
            `${API_VERSION_PREFIX}/admin/users/12/test-clock`,
        );
    });
});

describe('ENDPOINTS.ADMIN_SCHEDULED_JOBS resolve-delivery (C18)', () => {
    it('builds the resolve-delivery route', () => {
        expect(ENDPOINTS.ADMIN_SCHEDULED_JOBS.RESOLVE_DELIVERY(44)).toBe(
            `${API_VERSION_PREFIX}/admin/scheduled-jobs/44/resolve-delivery`,
        );
    });
});

describe('ENDPOINTS.ADMIN_DATA_HISTORY', () => {
    it('builds the data-browser history routes under admin.data', () => {
        expect(ENDPOINTS.ADMIN_DATA_HISTORY.HISTORY('news', 9)).toBe(
            `${API_VERSION_PREFIX}/admin/data/tables/news/records/9/history`,
        );
        expect(ENDPOINTS.ADMIN_DATA_HISTORY.VERSION('news', 9, 2)).toBe(
            `${API_VERSION_PREFIX}/admin/data/tables/news/records/9/versions/2`,
        );
        expect(ENDPOINTS.ADMIN_DATA_HISTORY.COMPARE('a/b', 1)).toBe(
            `${API_VERSION_PREFIX}/admin/data/tables/a%2Fb/records/1/compare`,
        );
        expect(ENDPOINTS.ADMIN_DATA_HISTORY.RESTORE('news', 9)).toBe(
            `${API_VERSION_PREFIX}/admin/data/tables/news/records/9/restore`,
        );
        expect(ENDPOINTS.ADMIN_DATA_HISTORY.VERSION_FILE('news', 9, 2, 'doc')).toBe(
            `${API_VERSION_PREFIX}/admin/data/tables/news/records/9/versions/2/files/doc`,
        );
    });
});

/**
 * Canonical resolve contract: SSR, browser, and mobile must produce the same
 * query encoding for path / language_id / preview.
 */
describe('buildPagesResolve* (DB-driven routing)', () => {
    it('exposes the static resolve route constant', () => {
        expect(ENDPOINTS.PAGES.RESOLVE_ROUTE).toBe(`${API_VERSION_PREFIX}/pages/resolve`);
    });

    it('normalizes paths before encoding', () => {
        expect(normalizePagesResolvePath('/team/7/')).toBe('/team/7');
        expect(normalizePagesResolvePath('team/7')).toBe('/team/7');
        expect(normalizePagesResolvePath('/')).toBe('/');
        expect(normalizePagesResolvePath('/reset/42/abc?x=1#y')).toBe('/reset/42/abc');
    });

    it('builds identical BFF and full URLs for path-only resolve', () => {
        const params = { path: '/team/7' };
        expect(buildPagesResolveQuery(params)).toBe('path=%2Fteam%2F7');
        expect(buildPagesResolvePath(params)).toBe('/pages/resolve?path=%2Fteam%2F7');
        expect(buildPagesResolveUrl(params)).toBe(
            `${API_VERSION_PREFIX}/pages/resolve?path=%2Fteam%2F7`,
        );
    });

    it('includes language_id and preview=true when requested', () => {
        const params = { path: '/reset/42/abc.def~1', languageId: 2, preview: true };
        expect(buildPagesResolveQuery(params)).toBe(
            'path=%2Freset%2F42%2Fabc.def%7E1&language_id=2&preview=true',
        );
        expect(buildPagesResolveUrl(params)).toBe(
            `${API_VERSION_PREFIX}/pages/resolve?path=%2Freset%2F42%2Fabc.def%7E1&language_id=2&preview=true`,
        );
    });

    it('omits language_id when absent or non-positive', () => {
        expect(buildPagesResolveQuery({ path: '/', languageId: null })).toBe('path=%2F');
        expect(buildPagesResolveQuery({ path: '/', languageId: 0 })).toBe('path=%2F');
        expect(buildPagesResolveQuery({ path: '/', preview: false })).toBe('path=%2F');
    });
});
