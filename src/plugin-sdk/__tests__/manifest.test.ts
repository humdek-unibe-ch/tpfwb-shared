/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/
import { describe, expect, expectTypeOf, it } from 'vitest';
import type { IPluginManifestApiRoute } from '../manifest';

describe('IPluginManifestApiRoute', () => {
    it('accepts public: true on a route item (C3)', () => {
        const route: IPluginManifestApiRoute = {
            name: 'surveyjs_public_published',
            path: '/cms-api/v1/plugins/tpfwb-pl-survey_js/surveys/{id}/published',
            methods: ['GET'],
            public: true,
        };
        expect(route.public).toBe(true);
        expectTypeOf(route.public).toEqualTypeOf<boolean | undefined>();
    });

    it('keeps permissions-only routes valid without public', () => {
        const route: IPluginManifestApiRoute = {
            name: 'surveyjs_admin_list',
            path: '/cms-api/v1/plugins/tpfwb-pl-survey_js/surveys',
            methods: ['GET'],
            permissions: ['surveyjs.surveys.manage'],
        };
        expect(route.permissions).toEqual(['surveyjs.surveys.manage']);
        expect(route.public).toBeUndefined();
    });

    it('refuses the removed route permission string at the type level (P3-A2)', () => {
        const route: IPluginManifestApiRoute = {
            name: 'surveyjs_admin_list',
            path: '/cms-api/v1/plugins/tpfwb-pl-survey_js/surveys',
            methods: ['GET'],
            // @ts-expect-error route shorthand `permission` was removed in plugin API 0.5.0
            permission: 'surveyjs.surveys.manage',
        };
        expect(route.name).toBe('surveyjs_admin_list');
    });
});
