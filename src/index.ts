/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/
/**
 * @tpfwb/shared — public surface.
 *
 * Each subpath also has its own export:
 *   - `@tpfwb/shared/registry`
 *   - `@tpfwb/shared/theme`
 *   - `@tpfwb/shared/tailwind`
 *
 * The default export aggregates everything so consumers can do:
 *   import { BASE_STYLE_REGISTRY, replaceCalcedValues, ENDPOINTS } from '@tpfwb/shared';
 */

export * from './types';
export * from './registry';
export * from './api';
export * from './theme';
export * from './interpolation';
export * from './cms-classes';
export * from './assets';
export * from './content';
export * from './navigation';
export * from './sync';
export * from './texts';
export * from './utils';
export { PUBLIC_ID_PATTERN, isPublicId } from './utils/publicId';
export { activeCueText, parseWebVtt } from './utils/webVtt';
export type { IWebVttCue } from './utils/webVtt';
export * from './brand';
