/*
 * SPDX-FileCopyrightText: 2026 Humdek, University of Bern
 * SPDX-License-Identifier: MPL-2.0
 */
import { SYSTEM_TEXT_DEFAULTS, type TSystemTextKey } from './systemTexts.generated';

const DEFAULTS: Readonly<Record<string, string>> = SYSTEM_TEXT_DEFAULTS;

/**
 * The text of a system text key: the server's text (`GET /texts/{audience}`), else the generated English default,
 * else the key itself. Every `{{name}}` with a value in `params` is then replaced by that value; other `{{...}}`
 * stay as they are.
 */
export function resolveSystemText(
    texts: Readonly<Record<string, string>> | null | undefined,
    key: TSystemTextKey | string,
    params?: Readonly<Record<string, string | number>>,
): string {
    const text = texts?.[key] ?? DEFAULTS[key] ?? key;
    if (!params) {
        return text;
    }
    return text.replace(/\{\{\s*([^{}\s]+)\s*\}\}/g, (placeholder, name: string) =>
        Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : placeholder);
}
