/*
 * SPDX-FileCopyrightText: 2026 Humdek, University of Bern
 * SPDX-License-Identifier: MPL-2.0
 */
/**
 * Text keys of the text store (backend `App\Service\Text\TextKey`).
 *
 * A key is ASCII, compared byte for byte and at most {@link MAX_TEXT_KEY_BYTES} bytes long: a field name (`label`)
 * or the key of the text of an item of a structured property (`options.<id>`, `cards.<id>.<member>`). The part of a key
 * that comes from a person's value (an option's `value`) is percent-encoded so it stays ASCII and holds no dot; the
 * dots of a key always separate segments. Both encoders run the cases of
 * `tpfwb-backend/tests/fixtures/text-store/key-encoding.json`, so PHP and TypeScript cannot drift.
 */

/** The width of `texts.text_key` in bytes. */
export const MAX_TEXT_KEY_BYTES = 191;

const encoder = new TextEncoder();
const decoder = new TextDecoder();

/** RFC 3986 unreserved characters except the dot, which is the separator of a key. */
const UNRESERVED_SEGMENT_BYTE = /[A-Za-z0-9_~-]/;

/**
 * The part of a key that comes from a value: `A-Za-z0-9_~-` stay, every other UTF-8 byte becomes `%XX` with upper-case
 * hex (`a.b` -> `a%2Eb`, `a%2Eb` -> `a%252Eb`, `ä` -> `%C3%A4`).
 */
export function encodeTextKeySegment(value: string): string {
    let encoded = '';
    for (const byte of encoder.encode(value)) {
        const character = String.fromCharCode(byte);
        encoded += byte < 0x80 && UNRESERVED_SEGMENT_BYTE.test(character)
            ? character
            : `%${byte.toString(16).toUpperCase().padStart(2, '0')}`;
    }
    return encoded;
}

/** The value a segment was encoded from (the reverse of {@link encodeTextKeySegment}). */
export function decodeTextKeySegment(segment: string): string {
    const bytes: number[] = [];
    for (const match of segment.matchAll(/%([0-9A-Fa-f]{2})|[^%]+|%/g)) {
        if (match[1] !== undefined) {
            bytes.push(Number.parseInt(match[1], 16));
        } else {
            bytes.push(...encoder.encode(match[0]));
        }
    }
    return decoder.decode(Uint8Array.from(bytes));
}

/**
 * The key of the text of an item of a structured property: `<property>.<id>` for the first text member of the item,
 * `<property>.<id>.<member>` for a later one. The id and the member are segments.
 */
export function textItemKey(property: string, itemId: string, member: string | null = null): string {
    const key = `${property}.${encodeTextKeySegment(itemId)}`;
    return member === null ? key : `${key}.${encodeTextKeySegment(member)}`;
}

/** The parts of the key of an item text, as the person wrote them. */
export interface ITextItemKeyParts {
    property: string;
    itemId: string;
    member: string | null;
}

/**
 * The parts of the key of an item text (the reverse of {@link textItemKey}), or null when the key is no item key:
 * a plain field name, or a key with more segments than an item key has.
 */
export function parseTextItemKey(key: string): ITextItemKeyParts | null {
    const parts = key.split('.');
    if (parts.length < 2 || parts.length > 3 || parts.includes('')) {
        return null;
    }
    return {
        property: parts[0],
        itemId: decodeTextKeySegment(parts[1]),
        member: parts.length === 3 ? decodeTextKeySegment(parts[2]) : null,
    };
}

/** True when the key fits the column: the bytes are counted after the encoding, never characters. */
export function textKeyFits(key: string): boolean {
    return encoder.encode(key).length <= MAX_TEXT_KEY_BYTES;
}
