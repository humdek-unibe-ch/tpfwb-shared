/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/
import type { IBaseApiResponse } from './envelope';

export interface ILoginRequest {
    email: string;
    password: string;
    remember?: boolean;
}

export interface ITwoFactorVerifyRequest {
    challenge: string;
    code: string;
}

/** POST /auth/devices — register a native Firebase token of this device. */
export interface IRegisterDeviceRequest {
    token: string;
    platform: 'ios' | 'android';
    app_id: string;
    device_name?: string;
    os_version?: string;
    app_version?: string;
}

/** POST /auth/devices/remove — drop this device of the caller. */
export interface IRemoveDeviceRequest {
    token: string;
}

/** POST /auth/logout — optional refresh and device token. */
export interface ILogoutRequest {
    refresh_token?: string;
    device_token?: string;
}

export interface IRefreshRequest {
    refresh_token: string;
}

/** POST /auth/forgot-password — request a recovery email. */
export interface IForgotPasswordRequest {
    email: string;
}

/** POST /auth/reset-password — set a new password from the one-time token. */
export interface IResetPasswordRequest {
    token: string;
    password: string;
}

/** The five fields `login.json` sends with the tokens. */
export interface ILoginUser {
    /** The person's public id (UUID v4), never the internal number. */
    id: string;
    email: string;
    name: string;
    language_id: number | null;
    language_locale: string | null;
}

export interface ILoginSuccessData {
    access_token: string;
    refresh_token: string;
    user: ILoginUser;
}

/** Login answer when two-factor is required: an opaque challenge, never a user id. */
export interface ILogin2faRequired {
    requires_2fa: true;
    challenge: string;
}

export type ITwoFactorRequiredData = ILogin2faRequired;

export type ILoginSuccessResponse = IBaseApiResponse<ILoginSuccessData>;
export type ITwoFactorRequiredResponse = IBaseApiResponse<ILogin2faRequired>;
export type IDeviceRegisteredResponse = IBaseApiResponse<{ registered: boolean }>;
export type IDeviceRemovedResponse = IBaseApiResponse<{ removed: boolean }>;
export type ITwoFactorVerifySuccessResponse = IBaseApiResponse<ILoginSuccessData>;
export type ILogoutSuccessResponse = IBaseApiResponse<{ message: string }>;
export type IRefreshSuccessResponse = IBaseApiResponse<{
    access_token: string;
    refresh_token?: string;
}>;
export type ILanguagePreferenceUpdateResponse = IBaseApiResponse<{
    access_token?: string;
    language_id: number;
}>;

/**
 * Generic success for the forgot-password request. The backend always returns
 * `requested: true` regardless of whether the email matched an account, so the
 * endpoint cannot be used to enumerate registered users.
 */
export type IForgotPasswordResponse = IBaseApiResponse<{ requested: boolean }>;

/** Success when the recovery token was valid and the password was changed. */
export type IResetPasswordResponse = IBaseApiResponse<{ reset: boolean }>;
