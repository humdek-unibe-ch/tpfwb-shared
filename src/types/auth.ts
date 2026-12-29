/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/
/**
 * Auth + permission types shared by both apps.
 */

export interface ILanguagePreference {
    id: number;
    locale: string;
    language: string;
    csvSeparator?: string;
}

export interface ILanguage extends ILanguagePreference {
    /** The CMS default language; sent on every row of `/languages` and `/admin/languages`. */
    isDefault?: boolean;
    /** Set on rows of `/admin/languages` while the language is marked deleted (D267); ISO 8601; absent on `/languages`. */
    deleted_at?: string | null;
}

/** One role of the signed-in user (`GET /auth/user-data`). */
export interface IUserRole {
    id: number;
    name: string;
    description: string | null;
    /** Full-access role (rule 4.11: the server says so; never found by name). */
    is_superuser: boolean;
}

/** One group of the signed-in user. */
export interface IUserGroup {
    id: number;
    name: string;
    description: string | null;
}

/** Timezone of the signed-in user, or null when none is set and the CMS has no default. */
export interface IUserTimezone {
    id: number;
    code: string;
    name: string;
    description: string | null;
}

/** Preferred language of the signed-in user. */
export interface IUserLanguage {
    id: number | null;
    locale: string | null;
    name: string | null;
}

/**
 * User data from `GET /auth/user-data`. Field names mirror `user_data.json`.
 * `acl_stamp` is required here, as in the schema: every signed-in reply carries it
 * as `X-Acl-Stamp` as well.
 */
export interface IUserData {
    /** The person's public id (UUID v4), never the internal number. */
    id: string;
    email: string;
    name: string | null;
    user_name: string | null;
    blocked: boolean;
    acl_version: string | null;
    /**
     * Access stamp (live sync, C5): the same value the backend sends in the
     * `X-Acl-Stamp` header of every response to this user. A client that sees
     * a header value different from this one invalidates its user data.
     */
    acl_stamp: string;
    receives_notifications: boolean;
    receives_emails: boolean;
    /** When the account was created, UTC (ISO 8601 with Z). */
    created_at: string;
    /** The last completed sign-in, UTC; null when there was none. */
    last_login: string | null;
    language: IUserLanguage;
    timezone: IUserTimezone | null;
    roles: IUserRole[];
    permissions: string[];
    groups: IUserGroup[];
    activity: IUserActivity;
    display: IDisplaySettings;
}

/**
 * What the signed-in caller is told about participant activity (D321).
 * `tracked` is false while an admin impersonates the person.
 */
export interface IUserActivity {
    tracked: boolean;
    kinds: { page_view: boolean; click: boolean };
    choice: 'none' | 'opt_in' | 'opt_out';
    share: boolean | null;
}

/** Light, dark, or as the computer is set (D401). */
export type TColorSchemeChoice = 'light' | 'dark' | 'auto';

/** Menu layout of the admin: icon bar, one menu, two levels (D397). */
export type TAdminLayout = 'rail' | 'one' | 'two';

/** Colour theme of the admin (D396). */
export type TAdminAccent = 'ink' | 'indigo' | 'teal';

/** How the person wants the admin to look. */
export interface IAdminLook {
    layout: TAdminLayout;
    accent: TAdminAccent;
    menu_collapsed: boolean;
    shade_branch: boolean;
}

/** How the person wants the screens to look, kept in the account (D399, D401). It gives no right. */
export interface IDisplaySettings {
    /** For admin and website; `null` when the person never chose. */
    color_scheme: TColorSchemeChoice | null;
    /** Present for everybody, participants too. */
    admin: IAdminLook;
}

/** Body of `PUT /auth/user/display-settings`: at least one part; what is not sent stays. */
export interface IDisplaySettingsPatch {
    color_scheme?: TColorSchemeChoice;
    admin?: Partial<IAdminLook>;
}

/** JWT claims: the token holds only the person's public id (plus standard iat/exp). */
export interface IJwtPayload {
    sub: string;
    email?: string;
    iat: number;
    exp: number;
}

export interface IUserDataResponse {
    status: number;
    message: string;
    error: null | string;
    logged_in: boolean;
    meta: { version: string; timestamp: string };
    data: IUserData | null;
}

export * from './permissions.generated';
