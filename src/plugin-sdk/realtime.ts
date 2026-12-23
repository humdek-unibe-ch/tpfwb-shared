/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/
/**
 * `usePluginRealtime` — React hook for plugin topic subscription.
 *
 * The hook keeps its call shape:
 *
 *   const { data, isOnline, lastEventAt, error } = usePluginRealtime<TPayload>({
 *       pluginId: 'tpfwb-pl-survey_js',
 *       topic: 'surveys/{surveyId}/responses',
 *       topicParams: { surveyId: 42 },
 *   });
 *
 * It no longer opens an `EventSource`. It subscribes through the host stream
 * service {@link IHostRealtime} that web and mobile provide on the host
 * services object: `subscribe(topic, event, listener)`, with `topic` from
 * {@link pluginTopicPath}. The event it listens
 * to is `plugin`. When a payload is an {@link IPluginEvent} of this plugin
 * whose `event` matches `options.event` (or the topic key), the hook passes
 * `payload` to the consumer.
 *
 * `endpoint` and `transportFactory` stay on the options so existing callers
 * keep compiling; the hook does not use them.
 *
 * IMPORTANT: this hook never polls. Without a host stream it surfaces
 * `isOnline = false`.
 */

import { useEffect, useState } from 'react';
import type { IPluginEvent } from '../sync/events';
import {
    getMobileHostServices,
    getWebHostServices,
    type IHostRealtime,
} from './host-services';

/**
 * Kept so existing callers that typed a transport still compile.
 * The hook no longer opens a transport.
 */
export interface IRealtimeTransport {
    addEventListener(type: 'open' | 'error' | string, listener: (evt: unknown) => void): void;
    removeEventListener(type: 'open' | 'error' | string, listener: (evt: unknown) => void): void;
    close(): void;
    readyState: number;
}

export type TRealtimeTransportFactory = (url: string) => IRealtimeTransport;

export interface IUsePluginRealtimeOptions<TPayload = unknown> {
    /** Plugin id (`plugin.json#id`). */
    pluginId: string;
    /** Topic key as declared in the manifest (e.g. `surveys/{surveyId}/responses`). */
    topic: string;
    /** Topic parameters, appended as `/<name>/<value>` like the backend does. */
    topicParams?: Record<string, string | number>;
    /** Disable subscription without unmounting the consumer. */
    enabled?: boolean;
    /**
     * Unused. Kept so the signature stays. The host owns the stream.
     */
    endpoint?: string;
    /**
     * Unused. Kept so the signature stays. The host owns the stream.
     */
    transportFactory?: TRealtimeTransportFactory;
    /** Parser kept for callers that still pass one; unused for host events. */
    parse?: (raw: string) => TPayload;
    /**
     * Plugin event name to keep (`IPluginEvent.event`). Defaults to the
     * topic key.
     */
    event?: string;
}

export interface IUsePluginRealtimeResult<TPayload = unknown> {
    /** Latest matching payload, or `null` before the first event. */
    data: TPayload | null;
    /** `true` once the host subscription is in place. */
    isOnline: boolean;
    /** Wall-clock time of the last matching event, or `null`. */
    lastEventAt: Date | null;
    /** Most recent subscription error, or `null` when healthy. */
    error: Error | null;
}

/**
 * The plugin topic as the backend names it, without the instance prefix
 * (`PluginRealtimePublisher::resolveTopicIri`): `plugin/<pluginId>/<topic key>`
 * and then `/<name>/<value>` for each topic parameter, in the given order.
 * Every segment is URL-encoded and the key is encoded whole, placeholders
 * included. Hosts match it against the end of a granted `topics[].topic`.
 */
export function pluginTopicPath(
    pluginId: string,
    topicKey: string,
    topicParams: Record<string, string | number> = {},
): string {
    let path = `plugin/${encodeURIComponent(pluginId)}/${encodeURIComponent(topicKey)}`;
    for (const [name, value] of Object.entries(topicParams)) {
        path += `/${encodeURIComponent(name)}/${encodeURIComponent(String(value))}`;
    }
    return path;
}

function hostRealtime(): IHostRealtime | null {
    const web = getWebHostServices();
    if (web?.realtime) {
        return web.realtime;
    }
    const mobile = getMobileHostServices();
    if (mobile?.realtime) {
        return mobile.realtime;
    }
    return null;
}

function isPluginEvent(data: unknown): data is IPluginEvent {
    if (typeof data !== 'object' || data === null) {
        return false;
    }
    const candidate = data as Partial<IPluginEvent>;
    return typeof candidate.pluginId === 'string' && typeof candidate.event === 'string';
}

/**
 * Subscribe a React/React-Native component to one plugin topic of the
 * host stream and re-render whenever a matching payload arrives.
 *
 * Returns `{ data, isOnline, lastEventAt, error }`. Always cleans up on
 * unmount and on prop change.
 */
export function usePluginRealtime<TPayload = unknown>(
    options: IUsePluginRealtimeOptions<TPayload>,
): IUsePluginRealtimeResult<TPayload> {
    const {
        pluginId,
        topic,
        topicParams = {},
        enabled = true,
        event,
    } = options;

    const [data, setData] = useState<TPayload | null>(null);
    const [isOnline, setIsOnline] = useState<boolean>(false);
    const [lastEventAt, setLastEventAt] = useState<Date | null>(null);
    const [error, setError] = useState<Error | null>(null);

    const topicParamsKey = JSON.stringify(topicParams);
    const matchEvent = event ?? topic;

    useEffect(() => {
        if (!enabled) {
            setIsOnline(false);
            return undefined;
        }

        const realtime = hostRealtime();
        if (realtime === null) {
            setIsOnline(false);
            return undefined;
        }

        const topicPath = pluginTopicPath(
            pluginId,
            topic,
            JSON.parse(topicParamsKey) as Record<string, string | number>,
        );

        let cancelled = false;
        const listener = (payload: unknown): void => {
            if (cancelled) {
                return;
            }
            if (!isPluginEvent(payload)) {
                return;
            }
            if (payload.pluginId !== pluginId) {
                return;
            }
            if (payload.event !== matchEvent) {
                return;
            }
            setData(payload.payload as TPayload);
            setLastEventAt(new Date());
            setError(null);
        };

        let unsubscribe: (() => void) | undefined;
        try {
            unsubscribe = realtime.subscribe(topicPath, 'plugin', listener);
            setIsOnline(true);
            setError(null);
        } catch (subscribeErr) {
            setError(subscribeErr instanceof Error ? subscribeErr : new Error(String(subscribeErr)));
            setIsOnline(false);
            return undefined;
        }

        return (): void => {
            cancelled = true;
            setIsOnline(false);
            if (unsubscribe) {
                unsubscribe();
            }
        };
    }, [enabled, pluginId, topic, topicParamsKey, matchEvent]);

    return { data, isOnline, lastEventAt, error };
}
