/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/
/**
 * SDK contract version. Plugins declare which API they target in
 * `plugin.json` under `pluginApiVersion`. The host installer compares
 * declarations against this constant.
 *
 * Versioning rules:
 *   - patch (1.0.0 -> 1.0.1) — additive SDK fix, no contract change.
 *   - minor (1.0.x -> 1.1.0) — additive SDK feature.
 *   - major (1.x   -> 2.0)   — breaking SDK change.
 *
 * Independent from the npm `version` of `@tpfwb/shared`.
 *
 * `0.2.0` adds resource tags, the plugin sync map, manifest keys for settings /
 * rate limits / JSON Logic / cache categories / action-plannable jobs, and the
 * web SDK `resources` / `settings` / `sectionAnchor` surface (task
 * `2026-11-25-plugin-resource-hooks`). It also covers the optional mobile host
 * services `upload`, `requestPermission` / `openAppSettings` and
 * `getPluginStorage`, and the `parseInlineRich` / `stripHtmlToText` /
 * `IInlineNode` exports (the mobile renderer axis is `0.4.0`).
 *
 * `0.3.0` (task `2026-11-27-december-revision-rework`): the plugin revision
 * journal API, `PluginRandomSeedInterface`, `section.plugin.seed`, and host
 * services `users.searchManaged` (web and mobile). A bare `pluginApiVersion`
 * is a minimum within the same major **including the patch** (F332 / F363),
 * matching the backend `PluginCompatibility::pluginApiSatisfied`.
 * It also covers the backend data doors for a plugin's own data: records
 * without an owner (a visitor's) and taking them over, deleting a record,
 * column labels, the plugin's tables (C31) and the files of their records (C32).
 *
 * `0.4.0`: manifest `security.requestHeaders`, the request headers of a plugin
 * that the host adds to its CORS allow-list while the plugin is enabled, so a
 * cross-origin client (the mobile app in a browser) can send a secret as a
 * header instead of in the URL (decided 2026-12-04).
 *
 * `0.5.0` (task `2026-12-04-sh1-leftovers`): manifest aliases removed. Routes
 * use `permissions` (array) only; `compatibility.tpfwb` and top-level
 * `pluginApiVersion` only (no `compatibility.core` / `compatibility.pluginApi`
 * or route `permission` string); `archive` is required where the schema says so.
 *
 * `0.6.0` (task `2026-12-04-text-store`): manifest `texts[]` (the plugin's system
 * texts) and `settings[].translatable` / `audience`; `IPluginApi.text(key, params)`
 * on web and mobile; on the backend `PluginTextServiceInterface` and
 * `ServiceException` with a code (an error answer carries a stable code in
 * `error` and the text to show in `message`).
 */
export const PLUGIN_API_VERSION = '0.1.0' as const;

/**
 * Mobile renderer contract version. This is the SECOND, mobile-only
 * compatibility axis (independent of `PLUGIN_API_VERSION`): it versions the
 * mobile plugin rendering surface — the `registerMobile()` shape, `IStyleProps`
 * / `TPluginStyleImplMap`, and the mobile host SDK primitives — that a plugin's
 * mobile npm package compiles against.
 *
 * The mobile app and the `tpfwb-mobile-preview` image advertise this value
 * (in `version.json` + the signed `mobile-preview-release.json`). A plugin
 * declares the range it supports in `plugin.json` under `compatibility.mobile`;
 * the TPF Workbench Manager gates the plugin against the selected preview image's
 * advertised `mobileRendererVersion` using {@see isMobileRendererCompatible}.
 *
 * Bump rules mirror the SDK contract: patch = additive fix, minor = additive
 * renderer feature, major = breaking mobile renderer change.
 *
 * `0.2.0` adds the typed mobile host-services bridge (`IMobileHostServices` +
 * `set/getMobileHostServices`) so a plugin's mobile package routes protected
 * API calls through the native host (token + 401-refresh owned host-side)
 * instead of injecting raw tokens — an additive renderer feature.
 *
 * `0.3.0` adds the optional `IMobileHostServices.navigate(target, external)`
 * host-navigation capability so a plugin can honour an in-content redirect
 * through the host router (correct in the native app AND the CMS web preview
 * iframe) instead of touching `window.location` — an additive renderer feature.
 * It is optional, so older plugins/hosts stay compatible.
 *
 * `0.4.0` adds three optional host services and one text-helper export (task
 * `2026-11-25-plugin-resource-hooks`, C27 to C30): `upload` (multipart through
 * the host with the host's token), `requestPermission` / `openAppSettings`
 * (microphone and camera, asked by the app), `getPluginStorage` (a small device
 * key-value store per server, user and plugin), and `parseInlineRich` /
 * `stripHtmlToText` / `IInlineNode` exported from `plugin-sdk`. All members are
 * optional, so a plugin feature-detects them; plugins declare `>=` ranges in
 * `compatibility.mobile`.
 *
 * `0.5.0` passes the typed `page` to plugin styles (`IMobilePluginStyleProps`:
 * id, language id and code, light/dark mode, preview, route), the same shape the
 * web host passes, and adds the optional `IMobileHostServices.ui` (the app's UI
 * adapters, C35). A plugin that relies on `page` or `ui` declares `>=0.5.0`; one
 * that declares an older floor feature-detects both, because an app before
 * 0.5.0 passes neither.
 *
 * `0.6.0` (task `2026-12-16-pre-release-architecture`): a page section may carry
 * `track_clicks` when click tracking is on for the caller. A plugin that reads
 * it declares `>=0.6.0`.
 */
export const MOBILE_RENDERER_VERSION = '0.6.0' as const;

export interface ISemver {
    major: number;
    minor: number;
    patch: number;
    prerelease?: string;
}

const SEMVER_REGEX = /^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?$/;

export function parseSemver(version: string): ISemver {
    const match = SEMVER_REGEX.exec(version);
    if (!match) {
        throw new Error(`[plugin-sdk] not a valid semver: '${version}'.`);
    }
    return {
        major: Number(match[1]),
        minor: Number(match[2]),
        patch: Number(match[3]),
        prerelease: match[4],
    };
}

export function compareSemver(a: string, b: string): number {
    const pa = parseSemver(a);
    const pb = parseSemver(b);
    if (pa.major !== pb.major) return pa.major - pb.major;
    if (pa.minor !== pb.minor) return pa.minor - pb.minor;
    if (pa.patch !== pb.patch) return pa.patch - pb.patch;
    if (pa.prerelease && pb.prerelease) return pa.prerelease.localeCompare(pb.prerelease);
    if (pa.prerelease) return -1;
    if (pb.prerelease) return 1;
    return 0;
}

/**
 * Very small npm-style range matcher supporting `=`, `>=`, `<=`, `>`,
 * `<`, `^`, `~`, and the simple multi-clause syntax used by
 * `plugin.json` compatibility fields. Not a full semver implementation;
 * the backend uses Composer's resolver for actual install-time checks.
 */
export function satisfiesSemverRange(version: string, range: string): boolean {
    const v = parseSemver(version);
    return range
        .split('||')
        .some((clause) => clause
            .trim()
            .split(/\s+/)
            .every((part) => matchSingle(v, part.trim())));
}

function matchSingle(v: ISemver, part: string): boolean {
    if (!part) return true;
    if (part === '*' || part === 'x') return true;
    if (part.startsWith('^')) {
        const target = parseSemver(part.slice(1));
        if (target.major === 0) {
            if (target.minor === 0) return v.major === 0 && v.minor === 0 && v.patch === target.patch;
            return v.major === 0 && v.minor === target.minor && (v.patch > target.patch || (v.patch === target.patch && !v.prerelease));
        }
        return v.major === target.major && compareSemverObj(v, target) >= 0;
    }
    if (part.startsWith('~')) {
        const target = parseSemver(part.slice(1));
        return v.major === target.major && v.minor === target.minor && v.patch >= target.patch;
    }
    if (part.startsWith('>=')) return compareSemverObj(v, parseSemver(part.slice(2).trim())) >= 0;
    if (part.startsWith('<=')) return compareSemverObj(v, parseSemver(part.slice(2).trim())) <= 0;
    if (part.startsWith('>')) return compareSemverObj(v, parseSemver(part.slice(1).trim())) > 0;
    if (part.startsWith('<')) return compareSemverObj(v, parseSemver(part.slice(1).trim())) < 0;
    if (part.startsWith('=')) return compareSemverObj(v, parseSemver(part.slice(1).trim())) === 0;
    return compareSemverObj(v, parseSemver(part)) === 0;
}

function compareSemverObj(a: ISemver, b: ISemver): number {
    if (a.major !== b.major) return a.major - b.major;
    if (a.minor !== b.minor) return a.minor - b.minor;
    if (a.patch !== b.patch) return a.patch - b.patch;
    if (a.prerelease && b.prerelease) return a.prerelease.localeCompare(b.prerelease);
    if (a.prerelease) return -1;
    if (b.prerelease) return 1;
    return 0;
}

/** True when `version` is a bare `x.y.z` (not a range). */
function isBarePluginApiVersion(version: string): boolean {
    return /^\d+\.\d+\.\d+$/.test(version.trim());
}

/**
 * Normalise a bare declaration to three parts (`0.2` → `0.2.0`) so a two-part
 * floor still compares like the backend's full-version rule.
 */
function toFullBareSemver(version: string): string | null {
    const trimmed = version.trim();
    if (isBarePluginApiVersion(trimmed)) {
        return trimmed;
    }
    const twoPart = /^(\d+)\.(\d+)$/.exec(trimmed);
    if (twoPart) {
        return `${twoPart[1]}.${twoPart[2]}.0`;
    }
    return null;
}

/**
 * Non-throwing version of {@see assertPluginApiVersion} — returns true
 * when the plugin's declared `pluginApiVersion` is compatible with the
 * host SDK. Used by the frontend `PluginRuntime` so an incompatible
 * plugin is skipped (and logged) instead of crashing the host shell.
 *
 * A bare version is a minimum within the same major, **including the patch**
 * (decision R1-D2 / F332 / F363): host `0.3.0` accepts `0.3.0`, `0.2.0` and
 * `0.2.9`, and refuses `0.3.1`, `0.4.0` and `1.0.0`. An explicit range
 * (`^`, `~`, `>=`, `||`, ...) keeps its semver meaning.
 */
export function isPluginApiCompatible(required: string, host: string = PLUGIN_API_VERSION): boolean {
    const declared = required.trim();
    if (declared === '') {
        return true;
    }
    try {
        const bareDeclared = toFullBareSemver(declared);
        const bareHost = toFullBareSemver(host);
        if (bareDeclared !== null && bareHost !== null) {
            const req = parseSemver(bareDeclared);
            const h = parseSemver(bareHost);
            if (h.major !== req.major) {
                return false;
            }
            return compareSemver(bareHost, bareDeclared) >= 0;
        }
        return satisfiesSemverRange(host.trim(), declared);
    } catch {
        return false;
    }
}

/**
 * Throw if the plugin's required `pluginApiVersion` is not compatible
 * with this SDK's `PLUGIN_API_VERSION`. Same rule as
 * {@see isPluginApiCompatible}: bare = minimum within the major including
 * the patch; ranges keep their semver meaning.
 */
export function assertPluginApiVersion(required: string): void {
    const declared = required.trim();
    if (declared === '') {
        throw new Error(`[plugin-sdk] invalid pluginApiVersion '${required}'.`);
    }
    if (isPluginApiCompatible(declared, PLUGIN_API_VERSION)) {
        return;
    }
    const bare = toFullBareSemver(declared);
    if (bare !== null) {
        try {
            const req = parseSemver(bare);
            const host = parseSemver(PLUGIN_API_VERSION);
            if (host.major !== req.major) {
                throw new Error(
                    `[plugin-sdk] incompatible pluginApiVersion: plugin wants '${required}' but host is '${PLUGIN_API_VERSION}'.`,
                );
            }
        } catch (error) {
            if (error instanceof Error && error.message.startsWith('[plugin-sdk] incompatible')) {
                throw error;
            }
            throw new Error(`[plugin-sdk] invalid pluginApiVersion '${required}'.`, { cause: error });
        }
    }
    throw new Error(
        `[plugin-sdk] host SDK too old for plugin: plugin wants '${required}', host is '${PLUGIN_API_VERSION}'.`,
    );
}

/**
 * Non-throwing satisfaction check for the mobile-renderer axis: returns true
 * when the host's `mobileRendererVersion` falls inside the plugin's declared
 * `compatibility.mobile` range. Used by the TPF Workbench Manager preflight to gate
 * an enabled plugin's mobile package against the selected preview image, and by
 * the mobile/preview runtime to skip an incompatible plugin instead of crashing.
 * An empty/undefined range is treated as "no mobile support declared" → false.
 */
export function isMobileRendererCompatible(
    requiredRange: string | undefined,
    host: string = MOBILE_RENDERER_VERSION,
): boolean {
    if (!requiredRange) return false;
    try {
        return satisfiesSemverRange(host, requiredRange);
    } catch {
        return false;
    }
}

/**
 * Throw if the running CMS version is not in the plugin's declared
 * compatibility range.
 */
export function assertCmsCompatibility(cmsVersion: string, range: string): void {
    if (!satisfiesSemverRange(cmsVersion, range)) {
        throw new Error(
            `[plugin-sdk] CMS version '${cmsVersion}' does not satisfy plugin compatibility range '${range}'.`,
        );
    }
}

/**
 * Enforce the plugin version-semantics rule:
 *   - patch (1.0.0 -> 1.0.1) -- no DB change, no migration shipped.
 *   - minor (1.0.x -> 1.1.0) -- always carries a DB change/migration.
 *   - major (1.x   -> 2.x)   -- breaking change.
 *
 * The host installer + plugin CI call this with the lock-file `version`
 * and the candidate `version` to verify that what is being shipped
 * matches the semver bump.
 */
export function assertPluginVersionSemantics(
    prevVersion: string | undefined,
    nextVersion: string,
    options: { hasMigration: boolean },
): void {
    const next = parseSemver(nextVersion);

    if (!prevVersion) {
        // first install — any version, but if hasMigration=false and
        // it claims to be 0.0.x we cannot really verify the rule.
        return;
    }

    const prev = parseSemver(prevVersion);

    const bumpedMajor = next.major > prev.major;
    const bumpedMinor = next.minor > prev.minor && next.major === prev.major;
    const bumpedPatch = next.patch > prev.patch && next.minor === prev.minor && next.major === prev.major;

    if (bumpedMajor) {
        // breaking — migration optional but allowed.
        return;
    }
    if (bumpedMinor) {
        if (!options.hasMigration) {
            throw new Error(
                `[plugin-sdk] plugin minor bump (${prevVersion} -> ${nextVersion}) must ship a DB migration.`,
            );
        }
        return;
    }
    if (bumpedPatch) {
        if (options.hasMigration) {
            throw new Error(
                `[plugin-sdk] plugin patch bump (${prevVersion} -> ${nextVersion}) must not ship a DB migration.`,
            );
        }
        return;
    }

    if (compareSemver(nextVersion, prevVersion) <= 0) {
        throw new Error(
            `[plugin-sdk] plugin version did not increase: prev '${prevVersion}', next '${nextVersion}'.`,
        );
    }
}
