/*
 * SPDX-FileCopyrightText: 2026 Humdek, University of Bern
 * SPDX-License-Identifier: MPL-2.0
 */

/**
 * Export and import bundles, version 3.0 (task `2026-12-04-text-store`).
 *
 * Every bundle is one envelope (`format`, `version`, `exported_at`, `core_version`). Settings and properties sit under
 * `properties`, texts under `texts` as text key → locale → text. References between installs are names, never ids:
 * `@section:<name>`, `@table:<name>`, `@page:<keyword>`, `@asset:<uuid>`, `@group:<name>`.
 */

/** The bundle kinds. Another format answers `400 bundle_format`. */
export type TBundleFormat =
    | 'tpfwb/page-bundle'
    | 'tpfwb/section-bundle'
    | 'tpfwb/navigation-bundle'
    | 'tpfwb/asset-bundle'
    | 'tpfwb/action-bundle';

/** The members every bundle starts with. Another version answers `400 bundle_version`. */
export interface IBundleEnvelope<TFormat extends TBundleFormat> {
    /** The bundle kind. */
    format: TFormat;
    /** The bundle version; only `3.0` imports. */
    version: '3.0';
    /** ISO 8601 time of the export. */
    exported_at: string;
    /** Version of the core that exported the bundle. */
    core_version: string;
}

/** Texts of one item: text key → locale (`de-CH`) → text. */
export type TBundleTexts = Record<string, Record<string, string>>;

/** One problem of a bundle import. */
export interface IBundleProblem {
    /** Where in the bundle, e.g. `actions[0].table` or `menus.web_footer`. */
    path: string;
    /** A stable code, e.g. `bundle_reference`, `unknown_locale`, `already_present`. */
    code: string;
    /** The text to show. */
    message: string;
}

/** `data` of a refused import (`400 bundle_reference` or `bundle_invalid`): every problem, nothing written. */
export interface IBundleImportRefusal {
    /** The refusal code (`bundle_reference`, `bundle_invalid`); some answers omit it. */
    code?: string;
    /** The problems that refused the import. */
    errors: IBundleProblem[];
    /** Problems that alone would not refuse it. */
    warnings: IBundleProblem[];
}

/** `data` of an import refused for its format or version (`400 bundle_format`, `400 bundle_version`). */
export interface IBundleFormatRefusal {
    /** `bundle_format` or `bundle_version`. */
    code: string;
    /** The format or version this route takes. */
    expected: string;
    /** The format or version the file has. */
    received: string;
    /** The text to show. */
    detail: string;
}

/** One section of a section bundle (or of a page bundle's section tree). */
export interface ISectionBundleNode {
    /** Unique section name. */
    section_name: string;
    /** Style of the section. */
    style_name: string;
    /** Settings and properties: field name → value. */
    properties: Record<string, unknown>;
    /** Texts of the section, `options.<value>` for an option label. */
    texts: TBundleTexts;
    /** Child sections. */
    children: ISectionBundleNode[];
}

/** A section bundle (`GET /admin/pages/{page_id}/sections/export`, `…/sections/{section_id}/export`). */
export interface ISectionBundle extends IBundleEnvelope<'tpfwb/section-bundle'> {
    /** The exported sections. */
    sections: ISectionBundleNode[];
}

/** One asset of an asset bundle (`manifest.json` of the ZIP). */
export interface IAssetBundleAsset {
    /** The asset uuid; an asset whose uuid exists is left as it is. */
    uuid: string;
    /** Asset name. */
    name: string | null;
    /** `alt` per locale. */
    texts: TBundleTexts;
    /** MIME type of the file. */
    mime_type: string;
    /** File extension. */
    extension: string;
    /** Asset type, e.g. `Asset`. */
    asset_type: string;
    /** View groups by name. */
    groups: string[];
    /** Folder names from the root. */
    folder_path: string[];
    /** Path of the file inside the ZIP. */
    bundle_path: string;
}

/** The `manifest.json` of an asset bundle ZIP (`POST /admin/assets/export`). */
export interface IAssetBundle extends IBundleEnvelope<'tpfwb/asset-bundle'> {
    /** The exported assets. */
    assets: IAssetBundleAsset[];
}

/** Answer of `POST /admin/assets/import`. */
export interface IAssetImportResult {
    /** Number of assets created. */
    imported: number;
    /** Assets left as they are (`already_present`) and other notes. */
    warnings: IBundleProblem[];
}

/** One action of an action bundle. */
export interface IActionBundleAction {
    /** Action name. */
    name: string;
    /** Trigger type, e.g. `finished`. */
    trigger: string;
    /** The trigger table as `@table:<name>`. */
    table: string;
    /** The action config; text fields hold text keys, attachments `@asset:<uuid>`, groups `@group:<name>`. */
    config: Record<string, unknown>;
    /** The notification texts: text key → locale → text. */
    texts: TBundleTexts;
}

/** An action bundle (`GET /admin/actions/export?ids=`). */
export interface IActionBundle extends IBundleEnvelope<'tpfwb/action-bundle'> {
    /** The exported actions. */
    actions: IActionBundleAction[];
}

/** Body of `POST /admin/actions/import`. */
export interface IActionBundleImportRequest {
    /** The bundle, 1 to 100 actions. */
    bundle: IActionBundle;
}

/** Answer of `POST /admin/actions/import` (201): the import creates new actions with new ids. */
export interface IActionBundleImportResult {
    /** Number of actions created. */
    imported: number;
    /** The created actions. */
    actions: Array<{ id: number; name: string }>;
    /** Notes such as `unknown_locale`. */
    warnings: IBundleProblem[];
}
