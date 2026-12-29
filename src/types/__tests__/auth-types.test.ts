/*
 * SPDX-FileCopyrightText: 2026 Humdek, University of Bern
 * SPDX-License-Identifier: MPL-2.0
 */

import { describe, expectTypeOf, it } from 'vitest';
import type {
    IUserData,
    IUserGroup,
    IUserLanguage,
    IUserRole,
    IUserTimezone,
} from '../auth';
import type { ILoginSuccessData, ILoginUser } from '../api/auth';

describe('auth types', () => {
    it('matches the user-data schema', () => {
        const role = {
            id: 1,
            name: 'admin',
            description: null,
            is_superuser: true as const,
        } satisfies IUserRole;
        const group: IUserGroup = { id: 2, name: 'subject', description: null };
        const timezone: IUserTimezone = {
            id: 3,
            code: 'Europe/Zurich',
            name: 'Zurich',
            description: null,
        };
        const language: IUserLanguage = {
            id: 1,
            locale: 'en-GB',
            name: 'English',
        };
        const user: IUserData = {
            id: '3f2b8c1e-9d4a-4b7e-8f21-0c6d5a4e3b00',
            email: 'qa@example.com',
            name: 'QA',
            user_name: 'qa',
            blocked: false,
            acl_version: '1',
            acl_stamp: '0123456789abcdef',
            receives_notifications: true,
            receives_emails: true,
            created_at: '2026-12-19T08:08:47Z', last_login: null,
            language,
            timezone,
            roles: [role],
            permissions: ['admin.access'],
            groups: [group],
            activity: {
                tracked: false,
                kinds: { page_view: false, click: false },
                choice: 'opt_in',
                share: null,
            },
            display: {
                color_scheme: null,
                admin: { layout: 'rail', accent: 'ink', menu_collapsed: false, shade_branch: false },
            },
        };

        expectTypeOf(user.roles[0].is_superuser).toEqualTypeOf<boolean>();
        expectTypeOf(role.is_superuser).toEqualTypeOf<true>();
        expectTypeOf(user.timezone).toEqualTypeOf<IUserTimezone | null>();
        expectTypeOf<IUserData['id']>().toEqualTypeOf<string>();
        expectTypeOf<IUserData['last_login']>().toEqualTypeOf<string | null>();

        const loginUser: ILoginUser = {
            id: '3f2b8c1e-9d4a-4b7e-8f21-0c6d5a4e3b00',
            email: 'qa@example.com',
            name: 'QA',
            language_id: 1,
            language_locale: 'en-GB',
        };
        expectTypeOf<ILoginSuccessData['user']>().toEqualTypeOf<ILoginUser>();
        expectTypeOf(loginUser).toEqualTypeOf<ILoginUser>();
        expectTypeOf<ILoginUser['id']>().toEqualTypeOf<string>();
    });
});
