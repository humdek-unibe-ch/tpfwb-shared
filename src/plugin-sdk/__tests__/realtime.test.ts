/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/
import { createElement } from 'react';
import TestRenderer, { act, type ReactTestRenderer } from 'react-test-renderer';
import { afterEach, describe, expect, it, vi } from 'vitest';

import {
    setMobileHostServices,
    setWebHostServices,
    type IHostRealtime,
} from '../host-services';
import { pluginTopicPath, usePluginRealtime } from '../realtime';

afterEach(() => {
    setWebHostServices(null);
    setMobileHostServices(null);
    vi.unstubAllGlobals();
});

describe('usePluginRealtime', () => {
    it('rides the host stream', () => {
        const eventSource = vi.fn();
        vi.stubGlobal('EventSource', eventSource);

        let listener: ((data: unknown) => void) | undefined;
        const realtime: IHostRealtime = {
            subscribe(topic, event, next) {
                expect(topic).toBe('plugin/tpfwb-pl-survey_js/presence');
                expect(event).toBe('plugin');
                listener = next;
                return () => {
                    listener = undefined;
                };
            },
        };
        setWebHostServices({
            users: { searchManaged: async () => ({ items: [], total: 0, page: 1, page_size: 20 }) },
            pagePrompt: () => null,
            realtime,
        });

        let latest: { n: number } | null = null;
        function Probe(): null {
            const result = usePluginRealtime<{ n: number }>({
                pluginId: 'tpfwb-pl-survey_js',
                topic: 'presence',
                event: 'presence',
            });
            latest = result.data;
            return null;
        }

        let renderer: ReactTestRenderer | undefined;
        act(() => {
            renderer = TestRenderer.create(createElement(Probe));
        });

        expect(eventSource).not.toHaveBeenCalled();
        expect(listener).toBeTypeOf('function');

        act(() => {
            listener?.({ pluginId: 'tpfwb-pl-survey_js', event: 'presence', payload: { n: 1 } });
        });

        expect(latest).toEqual({ n: 1 });
        act(() => {
            renderer?.unmount();
        });
    });

    it('names the topic as the backend does', () => {
        expect(pluginTopicPath('p', 'surveys/{surveyId}/responses', { surveyId: '42' })).toBe(
            'plugin/p/surveys%2F%7BsurveyId%7D%2Fresponses/surveyId/42',
        );
        expect(pluginTopicPath('tpfwb-pl-survey_js', 'presence')).toBe('plugin/tpfwb-pl-survey_js/presence');
    });
});
