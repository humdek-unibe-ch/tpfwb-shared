/*
 * SPDX-FileCopyrightText: 2026 Humdek, University of Bern
 * SPDX-License-Identifier: MPL-2.0
 */

import { describe, expect, expectTypeOf, it } from 'vitest';
import {
    ENDPOINTS,
    PUBLIC_ID_PATTERN,
    REALTIME_EVENTS,
    isPublicId,
    type IActivityEventInput,
    type IActivityEventsRequest,
    type IActivityEventsResponse,
    type IActivityPreferenceRequest,
    type IActivitySettings,
    type IActivitySetupPage,
    type IAdminActivityEvent,
    type IAdminActivityEventsData,
    type IAuthEventsBootstrap,
    type IAuthEventsTopic,
    type ICreateFirebaseAppRequest,
    type IDataConfigEntry,
    type IDataConfigSort,
    type IDataFilterCondition,
    type IDataFilterGroup,
    type IFirebaseApp,
    type IGetPageResponse,
    type IImpersonationStatusEvent,
    type ILogin2faRequired,
    type ILogoutRequest,
    type IManagedUserItem,
    type INotificationOpenedRequest,
    type IPluginEvent,
    type IPluginOperationProgressEvent,
    type IPluginStateEvent,
    type IQueryPreviewData,
    type IQueryPreviewRequest,
    type IRegisterDeviceRequest,
    type IRemoveDeviceRequest,
    type IResetPasswordRequest,
    type IResolvePageResponse,
    type IScheduledJobRunnerSettings,
    type IScheduledJobRunnerStatus,
    type ISystemMaintenance,
    type ISystemUpdateEvent,
    type ITwoFactorVerifyRequest,
    type IUpdateFirebaseAppRequest,
    type IUpdateRunnerSettingsRequest,
    type IUserActivity,
    type TDataConfigRetrieve,
    type TDataConfigTimeRange,
    type TRevisionKind,
} from '../index';

describe('exports', () => {
    it('exports the 0.1.3 contracts', () => {
        expect(isPublicId).toBeTypeOf('function');
        expect(PUBLIC_ID_PATTERN).toBeInstanceOf(RegExp);
        expect(REALTIME_EVENTS.CHANGED).toBe('changed');
        expect(REALTIME_EVENTS.SYSTEM_UPDATE).toBe('system-update');
        expect(REALTIME_EVENTS.IMPERSONATION_STATUS).toBe('impersonation-status');
        expect(REALTIME_EVENTS.PLUGIN_STATE).toBe('plugin-state');
        expect(REALTIME_EVENTS.PLUGIN_OPERATION_PROGRESS).toBe('plugin-operation-progress');
        expect(REALTIME_EVENTS.PLUGIN).toBe('plugin');
        expect(ENDPOINTS.AUTH.DEVICES).toContain('/auth/devices');
        expect(ENDPOINTS.ACTIVITY.EVENTS).toContain('/activity/events');
        expect(ENDPOINTS.ADMIN_PUSH.APPS).toContain('/admin/push/apps');
        expect(ENDPOINTS.ADMIN_ACTIVITY.SETTINGS).toContain('/admin/activity/settings');
        expect(ENDPOINTS.USER.VALIDATE_TOKEN('abc')).toContain('/validate/abc');

        expectTypeOf<ILogin2faRequired>().toHaveProperty('challenge');
        expectTypeOf<ITwoFactorVerifyRequest>().toHaveProperty('challenge');
        expectTypeOf<IResetPasswordRequest>().not.toHaveProperty('id_users');
        expectTypeOf<IRegisterDeviceRequest>().toHaveProperty('app_id');
        expectTypeOf<IRemoveDeviceRequest>().toHaveProperty('token');
        expectTypeOf<ILogoutRequest>().toHaveProperty('device_token');
        expectTypeOf<IUserActivity>().toHaveProperty('tracked');
        expectTypeOf<IManagedUserItem['id']>().toEqualTypeOf<string>();
        expectTypeOf<IDataConfigEntry>().toHaveProperty('scope');
        expectTypeOf<TDataConfigRetrieve>().toEqualTypeOf<'first' | 'last' | 'all' | 'all_as_array' | 'JSON'>();
        expectTypeOf<TDataConfigTimeRange>().toEqualTypeOf<
            'last_hour' | 'last_day' | 'last_week' | 'last_month' | 'last_year'
        >();
        expectTypeOf<IDataConfigSort>().toHaveProperty('column');
        expectTypeOf<IDataFilterGroup>().toHaveProperty('children');
        expectTypeOf<IDataFilterCondition>().toHaveProperty('operator');
        expectTypeOf<IQueryPreviewRequest>().toHaveProperty('table');
        expectTypeOf<IAdminActivityEventsData['pagination']>().toHaveProperty('totalCount');
        expectTypeOf<IQueryPreviewData>().toHaveProperty('rows');
        expect(ENDPOINTS.ADMIN_HISTORY.ACTIVITY_SETTINGS).toBe('/cms-api/v1/admin/activity/settings/history');
        expectTypeOf<'firebase_app'>().toMatchTypeOf<TRevisionKind>();
        expectTypeOf<IScheduledJobRunnerSettings>().toHaveProperty('tick_seconds');
        expectTypeOf<IScheduledJobRunnerStatus>().toHaveProperty('settings');
        expectTypeOf<IUpdateRunnerSettingsRequest>().toHaveProperty('enabled');
        expectTypeOf<ISystemMaintenance>().not.toHaveProperty('forced_by_env');
        expectTypeOf<IFirebaseApp>().toHaveProperty('key_hint');
        expectTypeOf<ICreateFirebaseAppRequest>().toHaveProperty('service_account');
        expectTypeOf<IUpdateFirebaseAppRequest>().toHaveProperty('label');
        expectTypeOf<INotificationOpenedRequest>().toHaveProperty('job');
        expectTypeOf<IActivityEventInput>().toHaveProperty('session_id');
        expectTypeOf<IActivityEventsRequest>().toHaveProperty('events');
        expectTypeOf<IActivityEventsResponse>().toHaveProperty('data');
        expectTypeOf<IActivitySettings>().toHaveProperty('pages');
        expectTypeOf<IActivitySetupPage>().toHaveProperty('tracked');
        expectTypeOf<IAdminActivityEvent>().toHaveProperty('page_ref');
        expectTypeOf<IActivityPreferenceRequest>().toHaveProperty('share');
        expectTypeOf<IGetPageResponse['data']>().toHaveProperty('activity');
        expectTypeOf<IResolvePageResponse['data']>().toHaveProperty('activity');
        expectTypeOf<ISystemUpdateEvent>().toHaveProperty('progressPercent');
        expectTypeOf<IImpersonationStatusEvent>().toHaveProperty('active');
        expectTypeOf<IImpersonationStatusEvent>().not.toHaveProperty('targetUserId');
        expectTypeOf<IImpersonationStatusEvent>().not.toHaveProperty('adminUserId');
        expectTypeOf<IPluginStateEvent>().toHaveProperty('change');
        expectTypeOf<IPluginOperationProgressEvent>().toHaveProperty('percent');
        expectTypeOf<IPluginEvent>().toHaveProperty('payload');
        expectTypeOf<IAuthEventsTopic>().toHaveProperty('events');
        expectTypeOf<IAuthEventsBootstrap>().toHaveProperty('topics');
    });
});
