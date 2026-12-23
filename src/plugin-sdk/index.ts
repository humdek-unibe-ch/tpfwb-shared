/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/
/**
 * `@tpfwb/shared/plugin-sdk` — public SDK consumed by every TPF Workbench
 * plugin's frontend and mobile package.
 *
 * Plugins import from this subpath ONLY. Importing from other internal
 * paths of `@tpfwb/shared` is not supported.
 *
 * The SDK has its own `pluginApiVersion` (see `version.ts`). Plugins
 * declare which `pluginApiVersion` they target in `plugin.json`; the
 * host installer compares the declaration with `PLUGIN_API_VERSION`
 * before allowing the plugin to load.
 */

export { PUBLIC_ID_PATTERN, isPublicId } from '../utils/publicId';

export {
    PLUGIN_API_VERSION,
    MOBILE_RENDERER_VERSION,
    assertPluginApiVersion,
    isPluginApiCompatible,
    isMobileRendererCompatible,
    assertCmsCompatibility,
    parseSemver,
    compareSemver,
    satisfiesSemverRange,
} from './version';

export type {
    IPluginManifest,
    IPluginManifestCompatibility,
    IPluginManifestDependency,
    IPluginManifestConflict,
    IPluginManifestSecurity,
    IPluginManifestCapability,
    IPluginManifestTrustLevel,
    IPluginManifestRealtimeTopic,
    IPluginManifestFeatureFlag,
    IPluginManifestLookupExtension,
    IPluginManifestPermission,
    IPluginManifestStyle,
    IPluginManifestStyleField,
    IPluginManifestStyleGroup,
    IPluginManifestFieldType,
    IPluginManifestField,
    IPluginManifestAdminPage,
    IPluginManifestApiRoute,
    IPluginManifestScheduledJob,
    IPluginManifestJobConfigSchema,
    IPluginManifestJobConfigProperty,
    IPluginManifestCacheCategory,
    IPluginManifestSetting,
    IPluginManifestText,
    IPluginManifestRateLimit,
    IPluginManifestJsonLogicOperation,
    IPluginManifestRecurringJob,
    IPluginManifestAsset,
    IPluginManifestMobile,
    IPluginManifestExternalHost,
    IPluginManifestDataAccess,
    IPluginManifestHealth,
    TPluginDomainEventName,
} from './manifest';

export type {
    IPluginRegistry,
    IRegistryReleaseRef,
    IRegistrySignatureBlock,
    IPluginRelease,
    TPluginRegistryChannel,
} from './registry';
export { PLUGIN_REGISTRY_CHANNELS } from './registry';

export type {
    IPluginLock,
    IPluginLockEntry,
    IPluginLockMobileEntry,
    IPluginLockMigration,
} from './lock';

export type {
    IPluginRegistration,
    IMobilePluginRegistration,
    IStyleDefinition,
    IFieldRendererDefinition,
    IPluginFieldRendererProps,
    IPluginPageModal,
    IPluginStylePage,
    IMobilePluginStyleProps,
    TPluginColorScheme,
    IPluginStyleProps,
    IAdminPageDefinition,
    IMenuItemDefinition,
    IPluginApi,
    IMobilePluginApi,
    IPluginHealthCheck,
    IPluginFeatureFlag,
    IPluginRealtimeTopic,
    IPluginRealtimePublisher,
    IRichTextEditorAdapter,
    IRichTextEditorAdapterOptions,
    IRichTextEditorValue,
    IResourceUsage,
    IPluginSettingViewItem,
    IPluginSettingsView,
} from './types';

export type { IPluginSyncEntry } from './sync-map';
export { matchPluginSyncEntries } from './sync-map';

export { definePlugin, defineMobilePlugin, definePluginRealtimeTopic } from './define';

export type {
    IMobileHostServices,
    IWebHostServices,
    IHostUsersServices,
    IHostRealtime,
    IMobileHostRequest,
    IMobileHostResponse,
    TMobileHostMethod,
    IMobileHostUploadFile,
    IMobileHostUploadRequest,
    IMobilePluginStorage,
    TMobileHostPermission,
    TMobileHostPermissionState,
    IManagedUserItem,
    IManagedUsersData,
    IManagedUsersQuery,
    IManagedUsersSearchParams,
    IManagedUsersResult,
} from './host-services';
export {
    setMobileHostServices,
    getMobileHostServices,
    setWebHostServices,
    getWebHostServices,
} from './host-services';
export { PLUGIN_UPLOAD_MAX_BYTES, PLUGIN_STORAGE_MAX_BYTES, pagePromptFromSearch } from './host-services';

// The app's UI components a plugin gets as `host.ui` (C35), typed here so a
// plugin never imports outside the SDK.
export type {
    IMobileUiAdapters,
    IMobileAdapterBaseProps,
    IMobileButtonProps,
    IMobileTextProps,
    IMobileContainerProps,
    IMobileCardProps,
    IMobileInputProps,
    IMobileTextareaProps,
    IMobileSwitchProps,
    IMobileCheckboxProps,
    IMobileSelectProps,
    IMobileSelectOption,
    IMobileModalProps,
} from '../types/mobile-adapters';

// Text helpers for native mobile plugin text (C30). One implementation: the
// same functions core renderers use; not copied.
export { parseInlineRich, stripHtmlToText } from '../content/inlineFormat';
export type { IInlineNode } from '../content/inlineFormat';

export type {
    IRealtimeTransport,
    TRealtimeTransportFactory,
    IUsePluginRealtimeOptions,
    IUsePluginRealtimeResult,
} from './realtime';
export { pluginTopicPath, usePluginRealtime } from './realtime';

export type { TPluginRuntimeShimSpecifier } from './runtime-shim';
export {
    PLUGIN_RUNTIME_SHIM_SPECIFIERS,
    PLUGIN_RUNTIME_SHIM_BASE_PATH,
    PLUGIN_RUNTIME_GLOBAL_KEY,
    PLUGIN_RUNTIME_IMPORT_MAP,
    buildPluginRuntimeShimPath,
    isPluginRuntimeShimSpecifier,
} from './runtime-shim';
