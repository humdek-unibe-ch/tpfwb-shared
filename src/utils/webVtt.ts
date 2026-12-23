/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/
/**
 * Reads a WebVTT captions file (`IVideoStyle.captions_src`) for a client whose
 * video player draws no captions itself. It reads what a caption needs: the
 * times and the plain text. Cue settings, styles and regions are ignored.
 */

/** One caption: shown from `start` until just before `end`, both in seconds. */
export interface IWebVttCue {
    start: number;
    end: number;
    text: string;
}

const TIME = String.raw`(?:(\d{2,}):)?([0-5]\d):([0-5]\d)\.(\d{3})`;
const TIMING_LINE = new RegExp(String.raw`^\s*${TIME}\s+-->\s+${TIME}(?:\s.*)?$`);
const SKIPPED_BLOCK = /^(?:NOTE|STYLE|REGION)(?:\s|$)/;
const ENTITIES: Record<string, string> = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&nbsp;': '\u00a0' };

function toSeconds(hours: string | undefined, minutes: string, seconds: string, millis: string): number {
    return (Number(hours ?? 0) * 3_600_000 + Number(minutes) * 60_000 + Number(seconds) * 1000 + Number(millis)) / 1000;
}

function plainText(lines: readonly string[]): string {
    return lines
        .join('\n')
        .replace(/<[^>]*>/g, '')
        .replace(/&(?:amp|lt|gt|nbsp);/g, (entity) => ENTITIES[entity] ?? entity)
        .trim();
}

function parseBlock(block: string): IWebVttCue | null {
    if (SKIPPED_BLOCK.test(block)) return null;
    const lines = block.split('\n');
    const timing = lines.findIndex((line) => line.includes('-->'));
    const match = TIMING_LINE.exec(lines[timing] ?? '');
    if (!match) return null;

    const [, startH, startM = '', startS = '', startMs = '', endH, endM = '', endS = '', endMs = ''] = match;
    const start = toSeconds(startH, startM, startS, startMs);
    const end = toSeconds(endH, endM, endS, endMs);
    const text = plainText(lines.slice(timing + 1));

    return end > start && text !== '' ? { start, end, text } : null;
}

/** The cues of a WebVTT file ordered by start; `[]` for anything that is no WebVTT. */
export function parseWebVtt(source: string): IWebVttCue[] {
    const content = source.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
    if (!/^WEBVTT(?:\s|$)/.test(content)) return [];

    return content
        .split(/\n{2,}/)
        .map(parseBlock)
        .filter((cue): cue is IWebVttCue => cue !== null)
        .sort((a, b) => a.start - b.start);
}

/** The text on screen at `seconds`: every cue that has started and not ended, one per line; `''` for none. */
export function activeCueText(cues: readonly IWebVttCue[], seconds: number): string {
    return cues
        .filter((cue) => cue.start <= seconds && seconds < cue.end)
        .map((cue) => cue.text)
        .join('\n');
}
