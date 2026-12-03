import { EnvironmentProviders } from "@angular/core";
export interface SatUIOptions {
  /**
   * Selector that toggles dark mode. Defaults to `.sat-dark`.
   * Pass `false` to disable PrimeNG's dark-mode handling.
   */
  darkModeSelector?: string | false;
  /**
   * PrimeNG ripple. Defaults to `true`.
   */
  ripple?: boolean;
  /**
   * PrimeUI license key for PrimeNG 22.
   *
   * PrimeNG 22 is not MIT-licensed and renders an "Invalid PrimeUI License"
   * notice when no key is configured. Supply the key from the host app's
   * environment; never commit it. See ADR-0005.
   */
  license?: string;
}
/**
 * Registers the Sat preset and PrimeNG defaults, plus the root-level
 * `ConfirmationService` and `MessageService` that `SatConfirmation` and
 * `SatToastService` inject. Do not re-provide them on a component: a
 * component-level instance would not be the one those services use.
 *
 * ```ts
 * bootstrapApplication(App, {
 *   providers: [provideSatUI()],
 * });
 * ```
 */
export declare function provideSatUI(options?: SatUIOptions): EnvironmentProviders;
export declare const satPreset: import("@primeuix/themes").Preset<import("@primeuix/themes/types/base").BaseDesignTokens>;