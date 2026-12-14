/*
 * SPDX-FileCopyrightText: 2026 Humdek, University of Bern
 * SPDX-License-Identifier: MPL-2.0
 */
import type { IBaseApiResponse } from './envelope';
import type { TTranslationFormat } from './translations';

/**
 * System texts and global values of the text store (task `2026-12-04-text-store`).
 * Field names are the snake_case wire names of the API.
 */

/** Audience of `GET /texts/{audience}`: the client that shows the texts. */
export type TSystemTextAudience = 'web' | 'mobile';

/** Data of `GET /texts/{audience}`: every system text of the audience in the request language, plugin texts included. */
export interface ISystemTextsResponse {
    /** The language the texts were picked in. */
    language_id: number;
    /** Key => text. */
    texts: Record<string, string>;
}

export type ISystemTextsApiResponse = IBaseApiResponse<ISystemTextsResponse>;

/**
 * Where the value of a system text in one language comes from (the precedence of the catalogue):
 * `override` the admin's text in that language, `shipped` the built-in text of that language, `inherited_override` /
 * `inherited_shipped` the admin's or the built-in text of the default language, `english` the built-in English text.
 */
export type TSystemTextSource = 'override' | 'shipped' | 'inherited_override' | 'inherited_shipped' | 'english';

/** The value of one system text in one real language (`GET /admin/texts/system`). */
export interface ISystemTextValue {
    language_id: number;
    locale: string;
    /** The text that shows in that language. */
    value: string;
    source: TSystemTextSource;
    /** The admin's text in that language; null when there is none ("reset" removes it). */
    override: string | null;
    /** sha256 (hex) of `override`; "" when there is none. Sent back as `seen_hash`. */
    override_hash: string;
}

/** One system text of the catalogue with its value in every real language (`GET /admin/texts/system`). */
export interface ISystemTextAdminEntry {
    key: string;
    /** Group on the screens. */
    group: string;
    /** The plugin that declares the text; null for a core text. */
    plugin_id: string | null;
    format: TTranslationFormat;
    /** The `{{variables}}` the text may use. */
    placeholders: string[];
    /** The `{{variables}}` every text of the key must keep (`400 placeholder_missing` otherwise). */
    required_placeholders: string[];
    values: ISystemTextValue[];
}

/** Data of `GET /admin/texts/system`, sorted by key. */
export interface ISystemTextsAdminResponse {
    entries: ISystemTextAdminEntry[];
}

/** One entry of `PUT /admin/texts/system`: the text of one key in one language; `content: null` resets it. */
export interface ISystemTextsSaveEntry {
    key: string;
    language_id: number;
    content: string | null;
    /** sha256 of the stored value the person saw (override_hash / content_hash); "" when there was none. */
    seen_hash: string;
}

/** Body of `PUT /admin/texts/system` (1 to 500 entries, written together). */
export interface ISystemTextsSaveRequest {
    entries: ISystemTextsSaveEntry[];
}

/** The text of a global value in one language. */
export interface IGlobalTextValue {
    language_id: number;
    locale: string;
    content: string;
    /** sha256 (hex) of `content`. Sent back as `seen_hash`. */
    content_hash: string;
}

/** One global value (`{{globals.<key>}}`) with its texts, sorted by language id. */
export interface IGlobalTextEntry {
    key: string;
    texts: IGlobalTextValue[];
}

/** Data of `GET /admin/texts/global` and of `PUT /admin/texts/global` (the whole set after the save), sorted by key. */
export interface IGlobalTextsResponse {
    entries: IGlobalTextEntry[];
}

/** One entry of `PUT /admin/texts/global`: one text of one variable in one language; `content: null` removes it. */
export interface IGlobalTextsSaveEntry {
    /** The variable name, `^[A-Za-z_][A-Za-z0-9_]{0,99}$`. */
    key: string;
    language_id: number;
    content: string | null;
    /** sha256 of the stored value the person saw (override_hash / content_hash); "" when there was none. */
    seen_hash: string;
}

/** Body of `PUT /admin/texts/global` (1 to 500 entries, written as one revision; texts not named stay). */
export interface IGlobalTextsSaveRequest {
    entries: IGlobalTextsSaveEntry[];
}

/** One text that changed since the screen read it (409 `text_changed`). */
export interface ITextChangedEntry {
    key: string;
    language_id: number;
}

/** `data` of the 409 `text_changed` answer of `PUT /admin/texts/system` and `PUT /admin/texts/global`. */
export interface ITextChangedErrorData {
    entries: ITextChangedEntry[];
}

/**
 * The texts of a menu item in one language (`translations[]` of the admin item answer). A write sends the rows without
 * `locale` and replaces the set: a language or member not sent is removed, an empty text is no text.
 */
export interface INavigationItemTranslation {
    language_id: number;
    /** Set in answers. */
    locale?: string;
    /** Stored for a `group` and an `external_url` item only; a page item shows its page title. */
    label?: string | null;
    description?: string | null;
    aria_label?: string | null;
}

/** The logo alt text in one language (`translations[]` of the admin navigation settings, `PUT /admin/navigation/settings`). */
export interface INavigationSettingsTranslation {
    language_id: number;
    /** Set in answers. */
    locale?: string;
    logo_alt: string | null;
}

/**
 * The alt text of an asset in one language (`translations[]` of the admin asset answer). An upload or edit sends the
 * list as the multipart field `translations` (a JSON string); a language not in it loses its alt.
 */
export interface IAssetTranslation {
    language_id: number;
    /** Set in answers. */
    locale?: string;
    alt: string | null;
}
