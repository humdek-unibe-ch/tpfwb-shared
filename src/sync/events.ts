/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/
/**
 * Live-stream event names and payloads (3h.5, D318). One stream per client.
 * A stored-data change is a tag of `changed`; a contentful event is only for
 * transient state on a private topic.
 */
import type { ISyncChangeMessage } from './types';

/** The six event names of the one live stream. */
export const REALTIME_EVENTS = {
    CHANGED: 'changed',
    SYSTEM_UPDATE: 'system-update',
    IMPERSONATION_STATUS: 'impersonation-status',
    PLUGIN_STATE: 'plugin-state',
    PLUGIN_OPERATION_PROGRESS: 'plugin-operation-progress',
    PLUGIN: 'plugin',
} as const;

export type TRealtimeEvent = (typeof REALTIME_EVENTS)[keyof typeof REALTIME_EVENTS];

/** `changed` carries tags only. Same shape as {@link ISyncChangeMessage}. */
export type IChangedEvent = ISyncChangeMessage;

export interface ISystemUpdateEvent {
    operationId: string;
    status: string;
    progressPercent: number;
}

export interface IImpersonationStatusEvent {
    active: boolean;
    targetUserId: number;
    adminUserId: number;
    targetEmail?: string;
    expiresAt?: string;
    expiresIn?: number;
}

export type TPluginStateChange =
    | 'installed'
    | 'enabled'
    | 'disabled'
    | 'updated'
    | 'uninstalled'
    | 'purged';

export interface IPluginStateEvent {
    pluginId: string;
    version: string;
    enabled: boolean;
    operationId: string;
    change: TPluginStateChange;
}

export interface IPluginOperationProgressEvent {
    operationId: string;
    pluginId: string;
    type: string;
    status: string;
    stage: string;
    percent: number;
}

/** Transient plugin state (presence, progress) on a plugin topic. */
export interface IPluginEvent<T = unknown> {
    pluginId: string;
    event: string;
    payload: T;
}

/** One topic of GET /auth/events `topics`. */
export interface IAuthEventsTopic {
    topic: string;
    events: string[];
}
