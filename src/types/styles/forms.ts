/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/
import type { IBaseStyle, IContentField, IStyleWithSpacing } from './base';
import type {
    TMantineColor,
    TSharedSize,
    TSharedRadius,
} from '../mantine/common';
import type {
    IFormListError,
    IFormListState,
    TFormListLayout,
    TFormListPresentation,
} from '../api/form-lists';

export type TMantineTextInputVariant = 'default' | 'filled' | 'unstyled';
export type TMantineTextareaAutosize = '0' | '1';
export type TMantineTextareaResize = 'none' | 'vertical' | 'both';
export type TMantineTextareaVariant = 'default' | 'filled' | 'unstyled';
export type TMantineUseInputWrapper = '0' | '1';
export type TMantineTranslatable = '0' | '1';
export type TMantineProgressTransition = '150' | '200' | '300' | '400' | '0' | string;
export type TSharedLabelPosition = 'left' | 'right';
// Mobile-only HeroUI Native knobs (no web/Mantine equivalent). The web
// renderer ignores `mobile_*`; only the mobile renderers read these.
export type TMobileSelectPresentation = 'bottom-sheet' | 'dialog' | 'popover';
export type TMobileFieldVariant = 'primary' | 'secondary';

export interface IFormStyle extends IStyleWithSpacing {
    style_name: 'form-log' | 'form-record' | 'entry-record-form';
    /** Optional auto-styled heading rendered above the form when set. */
    title?: IContentField<string>;
    /** Optional sub-heading rendered below the title when set. */
    description?: IContentField<string>;
    btn_save_label?: IContentField<string>;
    alert_success?: IContentField<string>;
    /** Translatable heading of the success alert (default "Success"). */
    alert_success_title?: IContentField<string>;
    name?: IContentField<string>;
    redirect_at_end?: IContentField<string>;
    btn_cancel_url?: IContentField<string>;
    btn_cancel_label?: IContentField<string>;
    alert_error?: IContentField<string>;
    /** Translatable heading of the error alert (default "Error"). */
    alert_error_title?: IContentField<string>;
    /** When '1', a confirmation dialog is shown before submit. */
    confirm_submit?: IContentField<string>;
    /** Message shown in the confirmation dialog before submit. */
    confirm_message?: IContentField<string>;
    /**
     * When '1', a successful submit closes the surrounding web modal (only has
     * an effect when the form's page is opened with `open_in_modal`). Web-only.
     */
    close_modal_on_save?: IContentField<string>;
    /**
     * Optional URL to navigate to after a successful submit (the parent list is
     * refreshed). Empty = stay / close the modal. Web-only.
     */
    redirect_on_save?: IContentField<string>;
    // RF-21: button knobs are portable to the mobile custom form (not a 1:1
    // component map). Promoted web_* -> shared_* so both renderers read them.
    buttons_size?: IContentField<string>;
    buttons_radius?: IContentField<string>;
    buttons_variant?: IContentField<string>;
    buttons_position?: IContentField<string>;
    buttons_order?: IContentField<string>;
    btn_save_color?: IContentField<string>;
    btn_cancel_color?: IContentField<string>;
    /**
     * When '1', a signed-in person who holds `form.on_behalf` and manages a
     * participant may name them as `on_behalf_of_user_id` on write (contract C6).
     * Default off.
     */
    allow_on_behalf?: IContentField<string>;
}

export interface IFormLogStyle extends IFormStyle {
    style_name: 'form-log';
    data_table?: IContentField<string>;
}

export interface IFormRecordStyle extends IFormStyle {
    style_name: 'form-record';
    /** Human-readable table name slug (runtime table is owned by section id). */
    name?: IContentField<string>;
    btn_update_label?: IContentField<string>;
    btn_update_color?: IContentField<string>;
    /**
     * '1' (default): the form only ever loads/updates the user's own records.
     * '0': shared editing — foreign records can be loaded/updated by users
     * holding UPDATE data access on the form's table (admins always pass).
     */
    own_entries_only?: IContentField<string>;
}

export interface IEntryRecordFormStyle extends IFormStyle {
    style_name: 'entry-record-form';
    btn_update_label?: IContentField<string>;
    btn_update_color?: IContentField<string>;
    /** Numeric data_tables.id or empty to use this section's owned table. */
    data_table?: IContentField<string>;
    /**
     * Route parameter carrying the record id (e.g. record_id on /cms/team/{record_id}).
     * When present the form loads that record; when absent the form stays empty (create).
     */
    load_record_from?: IContentField<string>;
    own_entries_only?: IContentField<string>;
}

export interface IInputStyle extends IBaseStyle {
    style_name: 'input';
    type_input?: IContentField<string>;
    label?: IContentField<string>;
    placeholder?: IContentField<string>;
    is_required?: IContentField<string>;
    name?: IContentField<string>;
    value?: IContentField<string>;
    min?: IContentField<string>;
    max?: IContentField<string>;
    disabled?: IContentField<string>;
    locked_after_submit?: IContentField<string>;
    size?: IContentField<TSharedSize>;
    radius?: IContentField<TSharedRadius>;
    web_left_icon?: IContentField<string>;
    web_right_icon?: IContentField<string>;
    web_variant?: IContentField<string>;
    translatable?: IContentField<TMantineTranslatable>;
}

export interface ITextInputStyle extends IStyleWithSpacing {
    style_name: 'text-input';
    label?: IContentField<string>;
    name?: IContentField<string>;
    value?: IContentField<string>;
    placeholder?: IContentField<string>;
    description?: IContentField<string>;
    is_required?: IContentField<string>;
    disabled?: IContentField<string>;
    web_left_icon?: IContentField<string>;
    web_right_icon?: IContentField<string>;
    size?: IContentField<TSharedSize>;
    radius?: IContentField<TSharedRadius>;
    web_text_input_variant?: IContentField<TMantineTextInputVariant>;
    // Capability pass (2026-06-22): max length (web + mobile) + mobile keyboard knobs.
    max_length?: IContentField<string>;
    mobile_keyboard_type?: IContentField<string>;
    mobile_auto_capitalize?: IContentField<string>;
    mobile_secure_entry?: IContentField<string>;
    // Mobile-only HeroUI Native field variant (primary = bordered, secondary = filled).
    mobile_input_variant?: IContentField<TMobileFieldVariant>;
    translatable?: IContentField<TMantineTranslatable>;
}

export interface ITextareaStyle extends IStyleWithSpacing {
    style_name: 'textarea';
    label?: IContentField<string>;
    placeholder?: IContentField<string>;
    is_required?: IContentField<string>;
    name?: IContentField<string>;
    value?: IContentField<string>;
    description?: IContentField<string>;
    disabled?: IContentField<string>;
    locked_after_submit?: IContentField<string>;
    rows?: IContentField<string>;
    web_variant?: IContentField<string>;
    web_left_icon?: IContentField<string>;
    web_right_icon?: IContentField<string>;
    // RF-18: row sizing is portable (mobile maps to numberOfLines / auto-grow).
    autosize?: IContentField<TMantineTextareaAutosize>;
    min_rows?: IContentField<string>;
    max_rows?: IContentField<string>;
    // RF-16: resize/variant have no clean React Native peer — stay web-only.
    web_textarea_resize?: IContentField<TMantineTextareaResize>;
    size?: IContentField<TSharedSize>;
    radius?: IContentField<TSharedRadius>;
    web_textarea_variant?: IContentField<TMantineTextareaVariant>;
    // Capability pass (2026-06-22): max length (web + mobile) + mobile auto-capitalize.
    max_length?: IContentField<string>;
    mobile_auto_capitalize?: IContentField<string>;
    // Mobile-only HeroUI Native field variant (primary = bordered, secondary = filled).
    mobile_textarea_variant?: IContentField<TMobileFieldVariant>;
    translatable?: IContentField<TMantineTranslatable>;
}

export interface IRichTextEditorStyle extends IStyleWithSpacing {
    style_name: 'rich-text-editor';
    label?: IContentField<string>;
    name?: IContentField<string>;
    value?: IContentField<string>;
    description?: IContentField<string>;
    is_required?: IContentField<string>;
    disabled?: IContentField<string>;
    web_rich_text_editor_variant?: IContentField<string>;
    rich_text_editor_placeholder?: IContentField<string>;
    web_rich_text_editor_bubble_menu?: IContentField<string>;
    web_rich_text_editor_text_color?: IContentField<string>;
    web_rich_text_editor_task_list?: IContentField<string>;
    translatable?: IContentField<TMantineTranslatable>;
}

export interface ISelectStyle extends IBaseStyle {
    style_name: 'select';
    label?: IContentField<string>;
    is_required?: IContentField<string>;
    name?: IContentField<string>;
    value?: IContentField<string>;
    placeholder?: IContentField<string>;
    /** Option catalogue [{ value, label? }]: the server fills label (the text of the option in the visitor's language). */
    options?: IContentField<string>;
    is_multiple?: IContentField<string>;
    max?: IContentField<string>;
    // RF-17: searchable/clearable are portable behaviour (was the stale
    // web-only `live_search` / `allow_clear`; mobile maps to search-field /
    // clear affordance where the adapter supports it).
    searchable?: IContentField<string>;
    disabled?: IContentField<string>;
    clearable?: IContentField<string>;
    locked_after_submit?: IContentField<string>;
    size?: IContentField<TSharedSize>;
    radius?: IContentField<TSharedRadius>;
    // Mobile-only: how the option list opens (HeroUI Native Select.Content
    // presentation). Empty = renderer default (bottom-sheet).
    mobile_select_presentation?: IContentField<TMobileSelectPresentation>;
}

export interface IRadioStyle extends IStyleWithSpacing {
    style_name: 'radio';
    label?: IContentField<string>;
    description?: IContentField<string>;
    name?: IContentField<string>;
    value?: IContentField<string>;
    is_required?: IContentField<string>;
    orientation?: IContentField<string>;
    size?: IContentField<TSharedSize>;
    color?: IContentField<TMantineColor>;
    /** Option catalogue [{ value, label? }]: the server fills label. */
    radio_options?: IContentField<string>;
    web_radio_label_position?: IContentField<string>;
    web_radio_variant?: IContentField<string>;
    web_radio_card?: IContentField<string>;
    tooltip_label?: IContentField<string>;
    web_tooltip_position?: IContentField<string>;
    disabled?: IContentField<string>;
    locked_after_submit?: IContentField<string>;
    web_use_input_wrapper?: IContentField<string>;
}

export interface ICheckboxStyle extends IStyleWithSpacing {
    style_name: 'checkbox';
    label?: IContentField<string>;
    name?: IContentField<string>;
    value?: IContentField<string>;
    is_required?: IContentField<string>;
    checkbox_value?: IContentField<string>;
    web_checkbox_icon?: IContentField<string>;
    // Label side (left/right) honoured on both platforms.
    label_position?: IContentField<TSharedLabelPosition>;
    description?: IContentField<string>;
    disabled?: IContentField<string>;
    size?: IContentField<TSharedSize>;
    radius?: IContentField<TSharedRadius>;
    color?: IContentField<TMantineColor>;
    locked_after_submit?: IContentField<string>;
    toggle_switch?: IContentField<string>;
    web_checkbox_checked?: IContentField<string>;
    web_checkbox_indeterminate?: IContentField<string>;
    web_use_input_wrapper?: IContentField<TMantineUseInputWrapper>;
    // Mobile-only HeroUI Native checkbox variant (primary / secondary).
    mobile_checkbox_variant?: IContentField<TMobileFieldVariant>;
}

/** One mark of `slider_marks_values` / `range_slider_marks_values`. A mark without a text has no `label`. */
export interface IStyleMark {
    value: number;
    label?: string;
}

export interface ISliderStyle extends IStyleWithSpacing {
    style_name: 'slider';
    label?: IContentField<string>;
    description?: IContentField<string>;
    name?: IContentField<string>;
    value?: IContentField<string>;
    web_numeric_min?: IContentField<string>;
    web_numeric_max?: IContentField<string>;
    web_numeric_step?: IContentField<string>;
    size?: IContentField<TSharedSize>;
    color?: IContentField<TMantineColor>;
    radius?: IContentField<TSharedRadius>;
    disabled?: IContentField<string>;
    is_required?: IContentField<string>;
    locked_after_submit?: IContentField<string>;
    /** JSON list of {@link IStyleMark} (a property); the server fills `label` in the visitor's language. */
    slider_marks_values?: IContentField<string>;
    web_slider_show_label?: IContentField<string>;
    web_slider_labels_always_on?: IContentField<string>;
    web_slider_inverted?: IContentField<string>;
    /** Linked by no style: the web renderer still reads it, so it always gets its default. */
    web_slider_thumb_size?: IContentField<string>;
    web_slider_required?: IContentField<string>;
    // Mobile-only: toggle the HeroUI Native Slider.Output value bubble.
    mobile_slider_show_value?: IContentField<string>;
}

export interface IRangeSliderStyle extends IStyleWithSpacing {
    style_name: 'range-slider';
    label?: IContentField<string>;
    description?: IContentField<string>;
    name?: IContentField<string>;
    value?: IContentField<string>;
    web_numeric_min?: IContentField<string>;
    web_numeric_max?: IContentField<string>;
    web_numeric_step?: IContentField<string>;
    /** JSON list of {@link IStyleMark} (a property); the server fills `label` in the visitor's language. */
    range_slider_marks_values?: IContentField<string>;
    web_range_slider_show_label?: IContentField<string>;
    web_range_slider_labels_always_on?: IContentField<string>;
    web_range_slider_inverted?: IContentField<string>;
    size?: IContentField<TSharedSize>;
    color?: IContentField<TMantineColor>;
    radius?: IContentField<TSharedRadius>;
    disabled?: IContentField<string>;
    // Mobile-only: toggle the HeroUI Native Slider.Output value bubble.
    mobile_range_slider_show_value?: IContentField<string>;
}

export interface IDatePickerStyle extends IStyleWithSpacing {
    style_name: 'datepicker';
    label?: IContentField<string>;
    name?: IContentField<string>;
    value?: IContentField<string>;
    is_required?: IContentField<string>;
    disabled?: IContentField<string>;
    description?: IContentField<string>;
    web_datepicker_type?: IContentField<string>;
    web_datepicker_format?: IContentField<string>;
    web_datepicker_locale?: IContentField<string>;
    datepicker_placeholder?: IContentField<string>;
    web_datepicker_min_date?: IContentField<string>;
    web_datepicker_max_date?: IContentField<string>;
    web_datepicker_first_day_of_week?: IContentField<string>;
    web_datepicker_weekend_days?: IContentField<string>;
    web_datepicker_clearable?: IContentField<string>;
    web_datepicker_allow_deselect?: IContentField<string>;
    web_datepicker_readonly?: IContentField<string>;
    web_datepicker_with_time_grid?: IContentField<string>;
    web_datepicker_consistent_weeks?: IContentField<string>;
    web_datepicker_hide_outside_dates?: IContentField<string>;
    web_datepicker_hide_weekends?: IContentField<string>;
    web_datepicker_time_step?: IContentField<string>;
    web_datepicker_time_format?: IContentField<string>;
    web_datepicker_date_format?: IContentField<string>;
    web_datepicker_time_grid_config?: IContentField<string>;
    web_datepicker_with_seconds?: IContentField<string>;
    /** Linked by no style: the web renderer still reads it, so it always gets its default. */
    size?: IContentField<TSharedSize>;
    /** Linked by no style: the web renderer still reads it, so it always gets its default. */
    radius?: IContentField<TSharedRadius>;
}

export interface ISwitchStyle extends IStyleWithSpacing {
    style_name: 'switch';
    label?: IContentField<string>;
    description?: IContentField<string>;
    switch_on_label?: IContentField<string>;
    switch_off_label?: IContentField<string>;
    size?: IContentField<TSharedSize>;
    color?: IContentField<TMantineColor>;
    radius?: IContentField<TSharedRadius>;
    disabled?: IContentField<string>;
    name?: IContentField<string>;
    is_required?: IContentField<string>;
    web_label_position?: IContentField<string>;
    value?: IContentField<string>;
    web_switch_on_value?: IContentField<string>;
    web_use_input_wrapper?: IContentField<string>;
    /** Linked by no style: the web and mobile renderers still read it, so they always get the default `0`. */
    web_switch_off_value?: IContentField<string>;
    // Capability pass (2026-06-22): thumb indicator + optional thumb icon.
    web_switch_with_thumb_indicator?: IContentField<string>;
    web_switch_thumb_icon?: IContentField<string>;
}

export interface IComboboxStyle extends IStyleWithSpacing {
    style_name: 'combobox';
    placeholder?: IContentField<string>;
    /** Option catalogue [{ value, label? }]: the server fills label. */
    combobox_options?: IContentField<string>;
    disabled?: IContentField<string>;
    label?: IContentField<string>;
    description?: IContentField<string>;
    name?: IContentField<string>;
    value?: IContentField<string>;
    is_required?: IContentField<string>;
    web_combobox_multi_select?: IContentField<string>;
    web_combobox_searchable?: IContentField<string>;
    web_combobox_creatable?: IContentField<string>;
    web_combobox_clearable?: IContentField<string>;
    web_combobox_separator?: IContentField<string>;
    web_multi_select_max_values?: IContentField<string>;
    // Mobile-only: reuses the select renderer; how the option list opens
    // (HeroUI Native Select.Content presentation). Empty = default bottom-sheet.
    mobile_select_presentation?: IContentField<TMobileSelectPresentation>;
}

export interface IColorInputStyle extends IStyleWithSpacing {
    style_name: 'color-input';
    label?: IContentField<string>;
    web_color_format?: IContentField<string>;
    // Capability pass (2026-06-22): picker behaviour toggles.
    web_color_input_with_eye_dropper?: IContentField<string>;
    web_color_input_disallow_input?: IContentField<string>;
    web_color_input_with_preview?: IContentField<string>;
    size?: IContentField<TSharedSize>;
    radius?: IContentField<TSharedRadius>;
    placeholder?: IContentField<string>;
    name?: IContentField<string>;
    value?: IContentField<string>;
    description?: IContentField<string>;
    is_required?: IContentField<string>;
    disabled?: IContentField<string>;}

export interface IColorPickerStyle extends IStyleWithSpacing {
    style_name: 'color-picker';
    label?: IContentField<string>;
    web_color_format?: IContentField<string>;
    web_color_picker_swatches_per_row?: IContentField<string>;
    web_color_picker_swatches?: IContentField<string>;
    color_picker_saturation_label?: IContentField<string>;
    color_picker_hue_label?: IContentField<string>;
    color_picker_alpha_label?: IContentField<string>;
    size?: IContentField<TSharedSize>;
    full_width?: IContentField<string>;
    name?: IContentField<string>;
    value?: IContentField<string>;
    description?: IContentField<string>;
    is_required?: IContentField<string>;}

export interface IFileInputStyle extends IStyleWithSpacing {
    style_name: 'file-input';
    web_file_input_multiple?: IContentField<string>;
    web_file_input_accept?: IContentField<string>;
    web_file_input_clearable?: IContentField<string>;
    web_file_input_max_size?: IContentField<string>;
    web_file_input_max_files?: IContentField<string>;
    web_file_input_drag_drop?: IContentField<string>;
    size?: IContentField<TSharedSize>;
    radius?: IContentField<TSharedRadius>;
    web_left_icon?: IContentField<string>;
    web_right_icon?: IContentField<string>;
    placeholder?: IContentField<string>;
    disabled?: IContentField<string>;
    is_required?: IContentField<string>;
    /** '1' = uploaded files are readable by anyone; default private (core 0.1.43). */
    files_public?: IContentField<string>;
    name?: IContentField<string>;
    label?: IContentField<string>;
    description?: IContentField<string>;
}

export interface INumberInputStyle extends IStyleWithSpacing {
    style_name: 'number-input';
    web_numeric_min?: IContentField<string>;
    web_numeric_max?: IContentField<string>;
    web_numeric_step?: IContentField<string>;
    web_number_input_decimal_scale?: IContentField<string>;
    web_number_input_clamp_behavior?: IContentField<string>;
    // Capability pass (2026-06-22): currency/units prefix-suffix + formatting.
    web_number_input_prefix?: IContentField<string>;
    web_number_input_suffix?: IContentField<string>;
    web_number_input_thousand_separator?: IContentField<string>;
    web_number_input_allow_negative?: IContentField<string>;
    web_number_input_hide_controls?: IContentField<string>;
    size?: IContentField<TSharedSize>;
    radius?: IContentField<TSharedRadius>;
    placeholder?: IContentField<string>;
    label?: IContentField<string>;
    description?: IContentField<string>;
    name?: IContentField<string>;
    value?: IContentField<string>;
    is_required?: IContentField<string>;
    disabled?: IContentField<string>;}

export interface ISegmentedControlStyle extends IStyleWithSpacing {
    style_name: 'segmented-control';
    /** Option catalogue [{ value, label? }]: the server fills label. */
    segmented_control_data?: IContentField<string>;
    orientation?: IContentField<string>;
    size?: IContentField<TSharedSize>;
    radius?: IContentField<TSharedRadius>;
    color?: IContentField<TMantineColor>;
    /** Linked by no style: the web renderer still reads it, so it always gets its default. */
    fullwidth?: IContentField<string>;
    disabled?: IContentField<string>;
    readonly?: IContentField<string>;
    web_segmented_control_item_border?: IContentField<string>;
    label?: IContentField<string>;
    description?: IContentField<string>;
    value?: IContentField<string>;
    is_required?: IContentField<string>;
    name?: IContentField<string>;
}

export interface IRatingStyle extends IStyleWithSpacing {
    style_name: 'rating';
    label?: IContentField<string>;
    description?: IContentField<string>;
    name?: IContentField<string>;
    disabled?: IContentField<string>;
    value?: IContentField<string>;
    readonly?: IContentField<string>;
    web_rating_count?: IContentField<string>;
    web_rating_fractions?: IContentField<string>;
    web_rating_use_smiles?: IContentField<string>;
    web_rating_empty_icon?: IContentField<string>;
    web_rating_full_icon?: IContentField<string>;
    web_rating_highlight_selected_only?: IContentField<string>;
    size?: IContentField<TSharedSize>;
    color?: IContentField<TMantineColor>;}

export interface IProgressStyle extends IStyleWithSpacing {
    style_name: 'progress';
    value?: IContentField<string>;
    color?: IContentField<TMantineColor>;
    radius?: IContentField<TSharedRadius>;
    size?: IContentField<TSharedSize>;
    web_progress_striped?: IContentField<string>;
    web_progress_animated?: IContentField<string>;
    web_progress_transition_duration?: IContentField<TMantineProgressTransition>;}

export interface IProgressRootStyle extends IBaseStyle {
    style_name: 'progress-root';
    size?: IContentField<TSharedSize>;
    radius?: IContentField<TSharedRadius>;
    web_progress_auto_contrast?: IContentField<string>;}

export interface IProgressSectionStyle extends IBaseStyle {
    style_name: 'progress-section';
    value?: IContentField<string>;
    color?: IContentField<TMantineColor>;
    web_progress_striped?: IContentField<string>;
    web_progress_animated?: IContentField<string>;
    label?: IContentField<string>;
    tooltip_label?: IContentField<string>;
    web_tooltip_position?: IContentField<string>;}

export interface IEntryTableEntry {
    record_id: number;
    id_users: number;
    /** Per-row delete permission (backend rule `canDeleteOwnedRecord`). */
    _can_delete?: boolean;
    /** Per-row edit permission (backend rule `canUpdateOwnedRecord`). */
    _can_edit?: boolean;
    /**
     * The version the record has when the page is built (present on rows that offer delete
     * or edit). Send it back as `expected_version`: a delete without it is refused (400), one
     * based on an old version is refused (409) and the record stays.
     */
    _version?: number;
    [key: string]: unknown;
}

/**
 * The built-in admin CRUD grid (renamed from `show-user-input` in the
 * CMS-in-CMS polish wave): a data table over a form's records with search /
 * sort / pagination / CSV, an "Add new" button, a per-row edit action and a
 * permission-gated per-row delete.
 */
export interface IEntryTableStyle extends IBaseStyle {
    style_name: 'entry-table';
    /** Optional auto-styled heading rendered above the entries when set. */
    title?: IContentField<string>;
    /** Message shown when there are no entries to display (default "No entries found."). */
    empty_text?: IContentField<string>;
    /** Source data table the form entries are read from (backend data binding). */
    data_table?: IContentField<string>;
    own_entries_only?: IContentField<string>;
    show_timestamp?: IContentField<string>;
    dt_sortable?: IContentField<string>;
    dt_searching?: IContentField<string>;
    dt_paginate?: IContentField<string>;
    dt_info?: IContentField<string>;
    dt_default_order_column?: IContentField<string>;
    dt_default_order_dir?: IContentField<string>;
    csv_export?: IContentField<string>;
    delete_entry?: IContentField<string>;
    fields_map?: IContentField<string>;
    /**
     * Optional URL of a create form. When set, the web table shows an "Add new"
     * button above it (e.g. opens the create form modal). Web-only.
     */
    add_url?: IContentField<string>;
    /**
     * Optional URL template for opening a row's edit form (e.g.
     * `/cms/team/{record_id}`). When set, each row with `_can_edit` gets an
     * edit action with the single-brace `{record_id}` placeholder substituted
     * by the renderer at click time. Web-only.
     */
    edit_url?: IContentField<string>;
    delete_modal_title?: IContentField<string>;
    delete_modal_body?: IContentField<string>;
    /**
     * When `1`, the web table shows a language selector above the grid and
     * reloads translatable cell values for the chosen locale (CMS app lists).
     * Default off.
     */
    show_language_preview?: IContentField<string>;
    spacing?: IContentField<string>;
    web_table_striped?: IContentField<string>;
    web_table_highlight_on_hover?: IContentField<string>;
    web_table_with_table_border?: IContentField<string>;
    web_table_with_column_borders?: IContentField<string>;
    web_table_with_row_borders?: IContentField<string>;
    web_table_sticky_header?: IContentField<string>;
    web_table_caption_side?: IContentField<string>;
    /**
     * entry-table rows, each keyed by the immutable data-column `field_key`
     * (issue #56 v2). Header labels come from {@link field_labels}, not the keys.
     */
    entries?: IEntryTableEntry[];
    /**
     * Header map `field_key => header` for {@link entries}, filled by the server in the visitor's language: the
     * header text of a `fields_map` column (text key `fields_map.<field_key>`); a key without a text shows itself.
     * `fields_map` only selects the columns.
     */
    field_labels?: Record<string, string>;
}

/**
 * Fields and server-added state both list styles share. The configuration
 * fields hold what the author set; the JSON fields (`list_columns`, `list_sort`,
 * `list_controls`, `list_fixed_filter`, `quick_actions`) are JSON documents the
 * server validates when the section is saved or imported, so a renderer never
 * parses them: it draws `list_state`.
 */
export interface IFormListBaseStyle extends IStyleWithSpacing {
    /**
     * The server-rendered state of the list for this visitor and URL, added by the
     * page endpoints after the page cache. Absent when {@link list_error} is set.
     */
    list_state?: IFormListState;
    /** Why the list has no state (sign in, not allowed, invalid parameter, bad configuration). The page is still served. */
    list_error?: IFormListError;
    /** Optional auto-styled heading rendered above the list when set. */
    title?: IContentField<string>;
    /** The list's name in the URL (`<key>.page`, `<key>.q`, ...); unique on a page. */
    list_key?: IContentField<string>;
    /**
     * Numeric `data_tables.id`, or empty.
     * - On `entry-form-list`: empty means the list owns its table (created on
     *   first submit as `data_tables.name = "<list section id>"`). Set to another
     *   table for a read-only override: the list only deletes and runs quick
     *   actions; inputs, create and edit are refused.
     * - On `data-view`: required; the view is always read-only.
     */
    data_table?: IContentField<string>;
    list_layout?: IContentField<TFormListLayout>;
    /** Rows per page, 1 to 100. */
    page_size?: IContentField<string>;
    /** JSON: up to 30 columns `{field, label, sortable, searchable, format}`. */
    list_columns?: IContentField<string>;
    /** JSON: up to 3 default sort keys `{field, direction}`. */
    list_sort?: IContentField<string>;
    /** JSON: up to 12 visitor controls (search-adjacent filters). */
    list_controls?: IContentField<string>;
    /** JSON: the author's dataset filter; every read and write of the list honours it. */
    list_fixed_filter?: IContentField<string>;
    /** '1' (default on `entry-form-list`): the list shows and changes the visitor's own records only. */
    own_entries_only?: IContentField<string>;
    label_empty?: IContentField<string>;
    label_search?: IContentField<string>;
}

/**
 * Form fields that an Entry List with Form carries when it is its own form.
 * Picked from {@link IFormRecordStyle} so labels, alerts and button knobs cannot
 * drift from standalone forms. Not included: `description` (the list has
 * `title`), `close_modal_on_save`, `redirect_on_save`, `btn_cancel_url` (the
 * list closes its modal or returns to itself).
 */
export type TEntryFormListFormFields = Pick<
    IFormRecordStyle,
    | 'name'
    | 'btn_save_label'
    | 'btn_save_color'
    | 'btn_update_label'
    | 'btn_update_color'
    | 'btn_cancel_label'
    | 'btn_cancel_color'
    | 'alert_success'
    | 'alert_success_title'
    | 'alert_error'
    | 'alert_error_title'
    | 'confirm_submit'
    | 'confirm_message'
    | 'buttons_size'
    | 'buttons_radius'
    | 'buttons_variant'
    | 'buttons_position'
    | 'buttons_order'
    | 'redirect_at_end'
    | 'allow_on_behalf'
>;

/**
 * Entry List with Form: a server-rendered list of records that is also the form
 * that creates and edits them. Put the inputs directly inside the list; the
 * first successful submit creates `data_tables.name = "<list section id>"`.
 * A nested `form-record` / `form-log` / `entry-record-form` / `entry-form-list`
 * is refused. When {@link IFormListBaseStyle.data_table} names another table,
 * the list is a read-only override (delete and quick actions only).
 */
export interface IEntryFormListStyle extends IFormListBaseStyle, TEntryFormListFormFields {
    style_name: 'entry-form-list';
    form_presentation?: IContentField<TFormListPresentation>;
    /** JSON: up to 8 server-defined quick actions `{id, label, confirm, set, when}`. */
    quick_actions?: IContentField<string>;
    allow_create?: IContentField<string>;
    allow_update?: IContentField<string>;
    allow_delete?: IContentField<string>;
    /** '1' offers versions, comparison and restore of a record. */
    show_history?: IContentField<string>;
    label_add?: IContentField<string>;
    label_confirm_delete?: IContentField<string>;
}

/**
 * Data View: the read-only sibling of {@link IEntryFormListStyle}. It shows a
 * table, cards or your own layout of records and never writes; a forged write is
 * refused. With the `custom` layout its child sections are the template of ONE
 * record: the server renders them per record into `list_state.rows[].sections`, so
 * the page itself carries no children for it.
 */
export interface IDataViewStyle extends IFormListBaseStyle {
    style_name: 'data-view';
    /** A site path containing `{record_id}` exactly once; a row links there. */
    detail_url?: IContentField<string>;
    /** Classes of the element that holds the records of the `custom` layout (for example a grid); web only. */
    list_row_css?: IContentField<string>;
}
