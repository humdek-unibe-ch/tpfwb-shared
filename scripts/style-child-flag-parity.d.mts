/*
 * SPDX-FileCopyrightText: 2026 Humdek, University of Bern
 * SPDX-License-Identifier: MPL-2.0
 */

export function parseBaseStyleRegistry(source: string): Map<string, boolean>;

export function checkChildFlagParity(
    registry: Map<string, boolean> | Record<string, boolean>,
    stylesSql: string,
    relationshipsSql: string,
): { drift: boolean; lines: string[] };
