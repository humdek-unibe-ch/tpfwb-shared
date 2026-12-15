/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/
/**
 * Public plugin manifest (`GET /plugins/manifest`).
 * Mirrors `responses/frontend/plugin_manifest.json`.
 */

export interface IPublicPluginAdminPage {
    slug: string;
    label: string;
    permission: string;
    icon?: string;
}

export interface IPublicPluginJsonLogicOperation {
    name: string;
    description?: string;
}

export interface IPublicPluginEntry {
    pluginId: string;
    name: string;
    version: string;
    pluginApiVersion: string;
    enabled: boolean;
    trustLevel?: string;
    capabilities?: string[];
    featureFlags?: Record<string, boolean>;
    frontendRuntimeUrl?: string | null;
    frontendRuntimeStylesheetUrl?: string | null;
    frontendRuntimeIntegrity?: string | null;
    frontendRuntimeFormat?: string | null;
    mobilePackage?: string | null;
    mobilePackageVersion?: string | null;
    adminPages?: IPublicPluginAdminPage[];
    jsonLogicOperations?: IPublicPluginJsonLogicOperation[];
    compatibility?: {
        tpfwb?: string;
        php?: string;
        node?: string;
        react?: string;
        reactNative?: string;
        expoSdk?: string;
        mobile?: string;
    };
}

export interface IPublicPluginManifest {
    cmsVersion?: string;
    sdkApiVersion?: string;
    safeMode?: boolean;
    plugins: IPublicPluginEntry[];
}
