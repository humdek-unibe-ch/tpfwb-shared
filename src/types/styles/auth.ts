/*
SPDX-FileCopyrightText: 2026 Humdek, University of Bern
SPDX-License-Identifier: MPL-2.0
*/
import type { IContentField, IStyleWithSpacing } from './base';
import type { TMantineColor, TMantineRadius } from '../mantine/common';

export interface ILoginStyle extends IStyleWithSpacing {
    style_name: 'login';
    label_user?: IContentField<string>;
    label_pw?: IContentField<string>;
    label_login?: IContentField<string>;
    label_pw_reset?: IContentField<string>;
    alert_fail?: IContentField<string>;
    login_title?: IContentField<string>;
    /** Optional subtitle under the title; hidden when empty. */
    subtitle?: IContentField<string>;
    /** Submit-button colour (cross-platform, via the shared mapper). */
    color?: IContentField<TMantineColor>;
    /** Label of the link that opens the registration page. */
    label_register?: IContentField<string>;
    /** Shown on a 429 from the login rate limiter; `{minutes}` = remaining wait. */
    alert_rate_limited?: IContentField<string>;
}

export interface IRegisterStyle extends IStyleWithSpacing {
    style_name: 'register';
    /** Group a new account joins (the group id). */
    group?: IContentField<string>;
    color?: IContentField<TMantineColor>;
    label_user?: IContentField<string>;
    label_pw?: IContentField<string>;
    label_submit?: IContentField<string>;
    alert_fail?: IContentField<string>;
    alert_success?: IContentField<string>;
    title?: IContentField<string>;
    success?: IContentField<string>;
    open_registration?: IContentField<string>;
    /** Label above the validation-code input (code-required mode only). */
    label_code?: IContentField<string>;
    /** Placeholder inside the validation-code input. */
    code_placeholder?: IContentField<string>;
    /** Label of the post-registration "return home" button. */
    label_go_home?: IContentField<string>;
    /** Label of the post-registration "open login" button. */
    label_go_to_login?: IContentField<string>;
}

export interface IValidateStyle extends IStyleWithSpacing {
    style_name: 'validate';
    label_pw?: IContentField<string>;
    alert_fail?: IContentField<string>;
    label_pw_confirm?: IContentField<string>;
    title?: IContentField<string>;
    subtitle?: IContentField<string>;
    alert_success?: IContentField<string>;
    label_name?: IContentField<string>;
    /** Label for the timezone select (anonymous-user activation form). */
    label_timezone?: IContentField<string>;
    name_placeholder?: IContentField<string>;
    name_description?: IContentField<string>;
    label_activate?: IContentField<string>;
    pw_placeholder?: IContentField<string>;
    name?: IContentField<string>;
    anonymous_user_name_description?: IContentField<string>;
    redirect_at_end?: IContentField<string>;
    // Cancel-button target page. Canonical name shared with form-log/form-record
    // and the mobile FormUserInput (slice 5 / RF-12: was the web-only `cancel_url`).
    btn_cancel_url?: IContentField<string>;
    label_save?: IContentField<string>;
    label_update?: IContentField<string>;
    label_cancel?: IContentField<string>;
    // RF-21: shared with form-log/form-record so the mobile custom form matches.
    buttons_size?: IContentField<string>;
    buttons_radius?: IContentField<string>;
    buttons_variant?: IContentField<string>;
    buttons_position?: IContentField<string>;
    buttons_order?: IContentField<string>;
    btn_save_color?: IContentField<string>;
    btn_cancel_color?: IContentField<string>;
    web_card_shadow?: IContentField<string>;
    web_card_padding?: IContentField<string>;
    radius?: IContentField<TMantineRadius>;
    web_border?: IContentField<string>;
    /** Activation lifecycle status text (shown after the registration email). */
    loading_title?: IContentField<string>;
    loading_text?: IContentField<string>;
    error_title?: IContentField<string>;
    error_heading?: IContentField<string>;
    error_text?: IContentField<string>;
    success_title?: IContentField<string>;
    /** Countdown text; use {seconds} as the placeholder. */
    redirect_text?: IContentField<string>;
}

export interface IResetPasswordStyle extends IStyleWithSpacing {
    style_name: 'reset-password';
    /** Submit/link-button colour (cross-platform, via the shared mapper). */
    color?: IContentField<TMantineColor>;
    /** Shown on a 429 from the password-recovery limiter; `{minutes}` = remaining wait. */
    alert_rate_limited?: IContentField<string>;
    label_pw_reset?: IContentField<string>;
    alert_success?: IContentField<string>;
    placeholder?: IContentField<string>;
    reset_title?: IContentField<string>;
    reset_label_pw?: IContentField<string>;
    reset_pw_placeholder?: IContentField<string>;
    reset_label_pw_confirm?: IContentField<string>;
    reset_pw_confirm_placeholder?: IContentField<string>;
    reset_label_submit?: IContentField<string>;
    reset_success_title?: IContentField<string>;
    reset_alert_success?: IContentField<string>;
    reset_redirect_text?: IContentField<string>;
    reset_error_invalid_token?: IContentField<string>;
    reset_error_pw_short?: IContentField<string>;
    reset_error_pw_mismatch?: IContentField<string>;
}

export interface ITwoFactorAuthStyle extends IStyleWithSpacing {
    style_name: 'two-factor-auth';
    label_code?: IContentField<string>;
    label_submit?: IContentField<string>;
    alert_fail?: IContentField<string>;
    title?: IContentField<string>;
    text_md?: IContentField<string>;
    label_expiration_2fa?: IContentField<string>;
    /** Shown on a 429 from the 2FA rate limiter; `{minutes}` = remaining wait. */
    alert_rate_limited?: IContentField<string>;
}

export interface IProfileStyle extends IStyleWithSpacing {
    style_name: 'profile';

    profile_title?: IContentField<string>;
    profile_account_info_title?: IContentField<string>;
    profile_label_email?: IContentField<string>;
    profile_label_username?: IContentField<string>;
    profile_label_name?: IContentField<string>;
    profile_label_created?: IContentField<string>;
    profile_label_last_login?: IContentField<string>;
    profile_label_timezone?: IContentField<string>;

    profile_name_change_title?: IContentField<string>;
    profile_name_change_description?: IContentField<string>;
    profile_name_change_label?: IContentField<string>;
    profile_name_change_placeholder?: IContentField<string>;
    profile_name_change_button?: IContentField<string>;
    profile_name_change_success?: IContentField<string>;
    profile_name_change_error_required?: IContentField<string>;
    profile_name_change_error_invalid?: IContentField<string>;
    profile_name_change_error_general?: IContentField<string>;

    profile_timezone_change_title?: IContentField<string>;
    profile_timezone_change_description?: IContentField<string>;
    profile_timezone_change_label?: IContentField<string>;
    profile_timezone_change_placeholder?: IContentField<string>;
    profile_timezone_change_button?: IContentField<string>;
    profile_timezone_change_success?: IContentField<string>;
    profile_timezone_change_error_required?: IContentField<string>;
    profile_timezone_change_error_general?: IContentField<string>;

    profile_communication_preferences_title?: IContentField<string>;
    profile_communication_preferences_description?: IContentField<string>;
    profile_receive_notifications_label?: IContentField<string>;
    profile_receive_notifications_description?: IContentField<string>;
    profile_receive_emails_label?: IContentField<string>;
    profile_receive_emails_description?: IContentField<string>;
    activity_share_label?: IContentField<string>;
    activity_share_description?: IContentField<string>;
    /** The log out button on the profile in the mobile app. */
    label_logout?: IContentField<string>;
    profile_communication_preferences_button?: IContentField<string>;
    profile_communication_preferences_success?: IContentField<string>;
    profile_communication_preferences_error_general?: IContentField<string>;

    profile_password_reset_title?: IContentField<string>;
    profile_password_reset_description?: IContentField<string>;
    profile_password_reset_label_current?: IContentField<string>;
    profile_password_reset_label_new?: IContentField<string>;
    profile_password_reset_label_confirm?: IContentField<string>;
    profile_password_reset_placeholder_current?: IContentField<string>;
    profile_password_reset_placeholder_new?: IContentField<string>;
    profile_password_reset_placeholder_confirm?: IContentField<string>;
    profile_password_reset_button?: IContentField<string>;
    profile_password_reset_success?: IContentField<string>;
    profile_password_reset_error_current_required?: IContentField<string>;
    profile_password_reset_error_current_wrong?: IContentField<string>;
    profile_password_reset_error_new_required?: IContentField<string>;
    profile_password_reset_error_confirm_required?: IContentField<string>;
    profile_password_reset_error_mismatch?: IContentField<string>;
    profile_password_reset_error_weak?: IContentField<string>;
    profile_password_reset_error_general?: IContentField<string>;

    profile_delete_title?: IContentField<string>;
    profile_delete_description?: IContentField<string>;
    profile_delete_alert_text?: IContentField<string>;
    profile_delete_modal_warning?: IContentField<string>;
    profile_delete_label_email?: IContentField<string>;
    profile_delete_placeholder_email?: IContentField<string>;
    profile_delete_button?: IContentField<string>;
    profile_delete_success?: IContentField<string>;
    profile_delete_error_email_required?: IContentField<string>;
    profile_delete_error_email_mismatch?: IContentField<string>;
    profile_delete_error_general?: IContentField<string>;

    profile_gap?: IContentField<string>;
    profile_use_accordion?: IContentField<string>;
    profile_accordion_multiple?: IContentField<string>;
    profile_accordion_default_opened?: IContentField<string>;

    profile_variant?: IContentField<string>;
    profile_radius?: IContentField<string>;
    profile_shadow?: IContentField<string>;

    profile_columns?: IContentField<string>;
}