/*
 * SPDX-FileCopyrightText: 2026 Humdek, University of Bern
 * SPDX-License-Identifier: MPL-2.0
 */

export function extractPhpSyncTagPattern(phpSource: string): string | null;
export function extractTsSyncTagPattern(tsSource: string): string | null;
export function checkSyncTagParity(phpSource: string, tsSource: string): string[];
