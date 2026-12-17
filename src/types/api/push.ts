/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/
/**
 * Firebase push apps and a tapped notification (3h.5, D315).
 * The service-account key is never returned; only `key_hint` is.
 */
import type { IBaseApiResponse } from './envelope';

/** One live Firebase app. Admin routes keep the integer `id`. */
export interface IFirebaseApp {
    id: number;
    app_id: string;
    label: string;
    project_id: string;
    key_hint: string | null;
    created_at: string;
    updated_at: string;
}

/** POST /admin/push/apps */
export interface ICreateFirebaseAppRequest {
    app_id: string;
    label: string;
    /** JSON text of the service-account key. */
    service_account: string;
}

/** PUT /admin/push/apps/{id} */
export interface IUpdateFirebaseAppRequest {
    label?: string;
    service_account?: string;
}

/** POST /notifications/opened */
export interface INotificationOpenedRequest {
    job: string;
}

export interface INotificationOpenedData {
    opened: boolean;
}

export interface IFirebaseAppsData {
    apps: IFirebaseApp[];
}

export interface IFirebaseAppDeletedData {
    deleted: boolean;
}

export type IFirebaseAppsResponse = IBaseApiResponse<IFirebaseAppsData>;
export type IFirebaseAppResponse = IBaseApiResponse<IFirebaseApp>;
export type IFirebaseAppDeletedResponse = IBaseApiResponse<IFirebaseAppDeletedData>;
export type INotificationOpenedResponse = IBaseApiResponse<INotificationOpenedData>;
