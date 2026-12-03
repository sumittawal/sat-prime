import * as i0 from "@angular/core";
import { OnChanges, OnDestroy } from "@angular/core";
import { InputText } from "primeng/inputtext";
import * as i1 from "primeng/bind";
import { Confirmation, ToastMessageOptions } from "primeng/api";
import { Textarea } from "primeng/textarea";
import { ToastClasses } from "primeng/toast";
import { PasswordDirective } from "primeng/password";
import { InputMaskDirective } from "primeng/inputmask";
type SatDotTone = 'success' | 'info' | 'warning' | 'neutral';
export declare const SAT_DOT_COLORS: Record<SatDotTone, string>;
export declare class SatLabel implements OnChanges, OnDestroy {
  private readonly host;
  private readonly renderer;
  dot: boolean;
  dotTone: SatDotTone;
  private dotElement;
  ngOnChanges(): void;
  ngOnDestroy(): void;
  private ensureDot;
  private removeDot;
  static ɵfac: i0.ɵɵFactoryDeclaration<SatLabel, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<SatLabel, "label[satLabel]", never, {
    "dot": {
      "alias": "dot";
      "required": false;
    };
    "dotTone": {
      "alias": "dotTone";
      "required": false;
    };
  }, {}, never, never, true, never>;
  static ngAcceptInputType_dot: unknown;
}
/**
 * PrimeNG `InputText` plus a status dot. Everything PrimeNG offers (`pSize`,
 * `variant`, `fluid`, `invalid`, ...) is inherited. See ADR-0006.
 */
export declare class SatInputText extends InputText {
  /** Status dot tone. Independent of PrimeNG's `invalid`. */
  readonly status: import("@angular/core").InputSignal<SatDotTone | null>;
  protected readonly dotColor: import("@angular/core").Signal<string | null>;
  static ɵfac: i0.ɵɵFactoryDeclaration<SatInputText, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<SatInputText, "input[satInputText]", never, {
    "status": {
      "alias": "status";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, [{
    directive: typeof i1.Bind;
    inputs: {};
    outputs: {};
  }]>;
}
/**
 * Marks a PrimeNG `p-confirmdialog` as the Sat confirm dialog. Every PrimeNG
 * input and output stays available; open it through `SatConfirmation`, which
 * supplies tone icons and button severity. See ADR-0006.
 */
export declare class SatConfirmDialog {
  static ɵfac: i0.ɵɵFactoryDeclaration<SatConfirmDialog, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<SatConfirmDialog, "p-confirmdialog[satConfirmDialog]", never, {}, {}, never, never, true, never>;
}
type SatConfirmTone = 'success' | 'info' | 'warning' | 'danger';
type SatConfirmOptions = Omit<Confirmation, 'acceptButtonProps'> & {
  acceptButtonProps?: Record<string, unknown>;
};
export declare class SatConfirmation {
  private readonly confirmation;
  success(options: SatConfirmOptions): void;
  info(options: SatConfirmOptions): void;
  warning(options: SatConfirmOptions): void;
  danger(options: SatConfirmOptions): void;
  private open;
  static ɵfac: i0.ɵɵFactoryDeclaration<SatConfirmation, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
/** PrimeNG `Textarea` plus a status dot. See ADR-0006. */
export declare class SatTextarea extends Textarea {
  /** Status dot tone. Independent of PrimeNG's `invalid`. */
  readonly status: import("@angular/core").InputSignal<SatDotTone | null>;
  protected readonly dotColor: import("@angular/core").Signal<string | null>;
  static ɵfac: i0.ɵɵFactoryDeclaration<SatTextarea, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<SatTextarea, "textarea[satTextarea]", never, {
    "status": {
      "alias": "status";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, [{
    directive: typeof i1.Bind;
    inputs: {};
    outputs: {};
  }]>;
}
/**
 * Status dot for PrimeNG components whose template we cannot reuse in a
 * subclass (Select, DatePicker, ...). Applied as a directive on the PrimeNG
 * element, so every PrimeNG input/output is untouched. The dot is drawn by
 * preset CSS from `data-sat-status`. See ADR-0006.
 */
declare abstract class SatStatus {
  /** Status dot tone. Independent of PrimeNG's `invalid`. */
  readonly status: import("@angular/core").InputSignal<SatDotTone | null>;
  protected readonly dotColor: import("@angular/core").Signal<string | null>;
  static ɵfac: i0.ɵɵFactoryDeclaration<SatStatus, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<SatStatus, never, never, {
    "status": {
      "alias": "status";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
/** Status dot on PrimeNG `Select`. See ADR-0006. */
export declare class SatSelect extends SatStatus {
  static ɵfac: i0.ɵɵFactoryDeclaration<SatSelect, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<SatSelect, "p-select[satSelect]", never, {}, {}, never, never, true, never>;
}
/** Status dot on PrimeNG `MultiSelect`. See ADR-0006. */
export declare class SatMultiSelect extends SatStatus {
  static ɵfac: i0.ɵɵFactoryDeclaration<SatMultiSelect, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<SatMultiSelect, "p-multiselect[satMultiSelect], p-multi-select[satMultiSelect]", never, {}, {}, never, never, true, never>;
}
/** Status dot on PrimeNG `AutoComplete`. See ADR-0006. */
export declare class SatAutoComplete extends SatStatus {
  static ɵfac: i0.ɵɵFactoryDeclaration<SatAutoComplete, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<SatAutoComplete, "p-autocomplete[satAutoComplete], p-auto-complete[satAutoComplete]", never, {}, {}, never, never, true, never>;
}
/** Status dot on PrimeNG `DatePicker`. See ADR-0006. */
export declare class SatDatePicker extends SatStatus {
  static ɵfac: i0.ɵɵFactoryDeclaration<SatDatePicker, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<SatDatePicker, "p-datepicker[satDatePicker], p-date-picker[satDatePicker]", never, {}, {}, never, never, true, never>;
}
/** Status dot on PrimeNG `InputNumber`. See ADR-0006. */
export declare class SatInputNumber extends SatStatus {
  static ɵfac: i0.ɵɵFactoryDeclaration<SatInputNumber, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<SatInputNumber, "p-inputnumber[satInputNumber], p-input-number[satInputNumber]", never, {}, {}, never, never, true, never>;
}
/** Status dot on PrimeNG `CascadeSelect`. See ADR-0006. */
export declare class SatCascadeSelect extends SatStatus {
  static ɵfac: i0.ɵɵFactoryDeclaration<SatCascadeSelect, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<SatCascadeSelect, "p-cascadeselect[satCascadeSelect], p-cascade-select[satCascadeSelect]", never, {}, {}, never, never, true, never>;
}
/** Status dot on PrimeNG `TreeSelect`. See ADR-0006. */
export declare class SatTreeSelect extends SatStatus {
  static ɵfac: i0.ɵɵFactoryDeclaration<SatTreeSelect, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<SatTreeSelect, "p-treeselect[satTreeSelect], p-tree-select[satTreeSelect]", never, {}, {}, never, never, true, never>;
}
/**
 * Message content for PrimeNG `p-toast` with an optional countdown ring. Use it
 * in the toast's `#message` template; `p-toast` keeps all its inputs, stacking,
 * motion and close button. See ADR-0006.
 */
export declare class SatToastMessage {
  readonly message: import("@angular/core").InputSignal<ToastMessageOptions>;
  /** Fallback ring duration (ms) when the message has no `life`; match `<p-toast [life]>`. */
  readonly life: import("@angular/core").InputSignal<number>;
  /** Shows the ring for every message; a single message can opt in with `data: { countdown: true }`. */
  readonly countdown: import("@angular/core").InputSignalWithTransform<boolean, unknown>;
  protected readonly classes: typeof ToastClasses;
  protected readonly ringLength = 56.55;
  protected readonly icon: import("@angular/core").Signal<string>;
  /** Ring duration in ms, or 0 when no ring is shown (off, sticky, or no life). */
  protected readonly duration: import("@angular/core").Signal<number>;
  static ɵfac: i0.ɵɵFactoryDeclaration<SatToastMessage, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SatToastMessage, "sat-toast-message", never, {
    "message": {
      "alias": "message";
      "required": true;
      "isSignal": true;
    };
    "life": {
      "alias": "life";
      "required": false;
      "isSignal": true;
    };
    "countdown": {
      "alias": "countdown";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
/** PrimeNG toast message plus the Sat countdown opt-in. */
type SatToastOptions = ToastMessageOptions & {
  data?: {
    countdown?: boolean;
  } & Record<string, unknown>;
};
/** Typed helpers over PrimeNG `MessageService`; raw `MessageService` keeps working. */
export declare class SatToastService {
  private readonly messages;
  success(summary: string, detail?: string, options?: SatToastOptions): void;
  info(summary: string, detail?: string, options?: SatToastOptions): void;
  warn(summary: string, detail?: string, options?: SatToastOptions): void;
  error(summary: string, detail?: string, options?: SatToastOptions): void;
  show(message: SatToastOptions): void;
  clear(key?: string): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<SatToastService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
/**
 * PrimeNG `PasswordDirective` plus a status dot. PrimeNG's directive already
 * applies `p-inputtext`, so the inputtext dot CSS covers it. See ADR-0006.
 */
export declare class SatPassword extends PasswordDirective {
  /** Status dot tone. */
  readonly status: import("@angular/core").InputSignal<SatDotTone | null>;
  protected readonly dotColor: import("@angular/core").Signal<string | null>;
  static ɵfac: i0.ɵɵFactoryDeclaration<SatPassword, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<SatPassword, "input[satPassword]", never, {
    "status": {
      "alias": "status";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, [{
    directive: typeof i1.Bind;
    inputs: {};
    outputs: {};
  }]>;
}
/**
 * PrimeNG `InputMaskDirective` for a native input. PrimeNG pairs it with
 * `pInputText`; here that role is `SatInputText` as a host directive, which
 * also supplies `status`. See ADR-0006.
 */
export declare class SatInputMask extends InputMaskDirective {
  static ɵfac: i0.ɵɵFactoryDeclaration<SatInputMask, never>;
  static ɵdir: i0.ɵɵDirectiveDeclaration<SatInputMask, "input[satInputMask]", never, {}, {}, never, never, true, [{
    directive: typeof SatInputText;
    inputs: {
      "status": "status";
      "pSize": "pSize";
      "variant": "variant";
      "fluid": "fluid";
      "invalid": "invalid";
    };
    outputs: {};
  }]>;
}
type SatSignatureMode = 'draw' | 'upload' | 'type';
/**
 * Collects a signature (drawn, uploaded or typed), shows it as a preview and
 * emits it as a PNG `File` once the user accepts. It never uploads anything
 * itself. Not a form control: it owns no model.
 */
export declare class SatSignature {
  /** The accepted signature as a PNG; the host app uploads it. */
  readonly accepted: import("@angular/core").OutputEmitterRef<File>;
  /** An accepted signature was discarded through Re-sign; drop any earlier upload. */
  readonly cleared: import("@angular/core").OutputEmitterRef<void>;
  protected readonly id: string;
  protected readonly mode: import("@angular/core").WritableSignal<SatSignatureMode>;
  protected readonly typed: import("@angular/core").WritableSignal<string>;
  protected readonly isAccepted: import("@angular/core").WritableSignal<boolean>;
  protected readonly error: import("@angular/core").WritableSignal<string>;
  private readonly drawn;
  private readonly upload;
  /** Bumped on every input change, so older previews can be told apart. */
  private readonly revision;
  protected readonly preview: import("@angular/core").WritableSignal<{
    file: File;
    url: string;
    revision: number;
  } | null>;
  protected readonly hasInput: import("@angular/core").Signal<boolean>;
  protected readonly stale: import("@angular/core").Signal<boolean>;
  private readonly canvas;
  private readonly fileInput;
  private pad?;
  constructor();
  protected setMode(mode: unknown): void;
  protected type(name: string): void;
  protected selectFile(file: File | undefined): void;
  protected clear(): void;
  protected createPreview(): Promise<void>;
  protected clearPreview(): void;
  protected retry(): void;
  protected accept(): void;
  protected resign(): void;
  private changed;
  private clearDrawing;
  private clearUpload;
  private fitCanvas;
  /** The current input as a canvas. */
  private render;
  static ɵfac: i0.ɵɵFactoryDeclaration<SatSignature, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SatSignature, "sat-signature", never, {}, {
    "accepted": "accepted";
    "cleared": "cleared";
  }, never, never, true, never>;
}
export type { SatConfirmOptions, SatConfirmTone, SatDotTone, SatToastOptions };