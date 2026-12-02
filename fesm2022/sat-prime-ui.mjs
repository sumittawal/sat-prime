import * as i0 from "@angular/core";
import { ChangeDetectionStrategy, Component, Directive, ElementRef, Input, Renderer2, Service, booleanAttribute, computed, inject, input } from "@angular/core";
import { PARENT_INSTANCE } from "primeng/basecomponent";
import * as i1 from "primeng/bind";
import { Bind } from "primeng/bind";
import { InputText, InputTextStyle } from "primeng/inputtext";
import { ConfirmationService, MessageService } from "primeng/api";
import { Textarea, TextareaStyle } from "primeng/textarea";
import { CheckIcon } from "primeng/icons/check";
import { ExclamationTriangleIcon } from "primeng/icons/exclamationtriangle";
import { InfoCircleIcon } from "primeng/icons/infocircle";
import { TimesCircleIcon } from "primeng/icons/timescircle";
import { ToastClasses } from "primeng/toast";
import { PasswordDirective, PasswordStyle } from "primeng/password";
import { InputMaskDirective, InputMaskStyle } from "primeng/inputmask";
const SAT_DOT_COLORS = {
	success: "light-dark(var(--p-green-500, #22c55e), var(--p-green-400, #4ade80))",
	info: "light-dark(var(--p-blue-500, #3b82f6), var(--p-blue-400, #60a5fa))",
	warning: "light-dark(var(--p-amber-500, #f59e0b), var(--p-amber-400, #fbbf24))",
	neutral: "var(--p-text-muted-color, #71717a)"
};
var SatLabel = class SatLabel {
	host = inject(ElementRef);
	renderer = inject(Renderer2);
	dot = false;
	dotTone = "neutral";
	dotElement = null;
	ngOnChanges() {
		if (!this.dot) {
			this.removeDot();
			return;
		}
		const color = SAT_DOT_COLORS[this.dotTone];
		const tone = color ? this.dotTone : "neutral";
		const element = this.ensureDot();
		this.renderer.setAttribute(element, "data-tone", tone);
		this.renderer.setStyle(element, "--sat-dot-color", color ?? SAT_DOT_COLORS.neutral);
	}
	ngOnDestroy() {
		this.removeDot();
	}
	ensureDot() {
		if (this.dotElement) return this.dotElement;
		const element = this.renderer.createElement("span");
		this.renderer.setAttribute(element, "aria-hidden", "true");
		this.renderer.addClass(element, "sat-label__dot");
		this.renderer.setStyle(element, "display", "inline-block");
		this.renderer.setStyle(element, "inline-size", "var(--sat-dot-size, 8px)");
		this.renderer.setStyle(element, "block-size", "var(--sat-dot-size, 8px)");
		this.renderer.setStyle(element, "border-radius", "9999px");
		this.renderer.setStyle(element, "background-color", "var(--sat-dot-color)");
		this.renderer.setStyle(element, "margin-inline-end", "var(--sat-field-gap, 0.5rem)");
		this.renderer.setStyle(element, "vertical-align", "middle");
		this.renderer.setStyle(element, "flex", "none");
		this.renderer.insertBefore(this.host.nativeElement, element, this.host.nativeElement.firstChild);
		this.dotElement = element;
		return element;
	}
	removeDot() {
		if (!this.dotElement) return;
		this.renderer.removeChild(this.host.nativeElement, this.dotElement);
		this.dotElement = null;
	}
	static ɵfac = i0.ɵɵngDeclareFactory({
		minVersion: "12.0.0",
		version: "22.2.4",
		ngImport: i0,
		type: SatLabel,
		deps: [],
		target: i0.ɵɵFactoryTarget.Directive
	});
	static ɵdir = i0.ɵɵngDeclareDirective({
		minVersion: "16.1.0",
		version: "22.2.4",
		type: SatLabel,
		isStandalone: true,
		selector: "label[satLabel]",
		inputs: {
			dot: [
				"dot",
				"dot",
				booleanAttribute
			],
			dotTone: "dotTone"
		},
		usesOnChanges: true,
		ngImport: i0
	});
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.4",
	ngImport: i0,
	type: SatLabel,
	decorators: [{
		type: Directive,
		args: [{ selector: "label[satLabel]" }]
	}],
	propDecorators: {
		dot: [{
			type: Input,
			args: [{ transform: booleanAttribute }]
		}],
		dotTone: [{ type: Input }]
	}
});
var SatInputText = class SatInputText extends InputText {
	status = input(null, ...ngDevMode ? [{ debugName: "status" }] : /* istanbul ignore next */ []);
	dotColor = computed(() => {
		const status = this.status();
		return status ? SAT_DOT_COLORS[status] : null;
	}, ...ngDevMode ? [{ debugName: "dotColor" }] : /* istanbul ignore next */ []);
	static ɵfac = i0.ɵɵngDeclareFactory({
		minVersion: "12.0.0",
		version: "22.2.4",
		ngImport: i0,
		type: SatInputText,
		deps: null,
		target: i0.ɵɵFactoryTarget.Directive
	});
	static ɵdir = i0.ɵɵngDeclareDirective({
		minVersion: "17.1.0",
		version: "22.2.4",
		type: SatInputText,
		isStandalone: true,
		selector: "input[satInputText]",
		inputs: { status: {
			classPropertyName: "status",
			publicName: "status",
			isSignal: true,
			isRequired: false,
			transformFunction: null
		} },
		host: { properties: {
			"attr.data-sat-status": "status()",
			"style.--sat-dot-color": "dotColor()"
		} },
		providers: [InputTextStyle, {
			provide: PARENT_INSTANCE,
			useExisting: SatInputText
		}],
		usesInheritance: true,
		hostDirectives: [{ directive: i1.Bind }],
		ngImport: i0
	});
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.4",
	ngImport: i0,
	type: SatInputText,
	decorators: [{
		type: Directive,
		args: [{
			selector: "input[satInputText]",
			providers: [InputTextStyle, {
				provide: PARENT_INSTANCE,
				useExisting: SatInputText
			}],
			hostDirectives: [Bind],
			host: {
				"[attr.data-sat-status]": "status()",
				"[style.--sat-dot-color]": "dotColor()"
			}
		}]
	}],
	propDecorators: { status: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "status",
			required: false
		}]
	}] }
});
var SatConfirmDialog = class SatConfirmDialog {
	static ɵfac = i0.ɵɵngDeclareFactory({
		minVersion: "12.0.0",
		version: "22.2.4",
		ngImport: i0,
		type: SatConfirmDialog,
		deps: [],
		target: i0.ɵɵFactoryTarget.Directive
	});
	static ɵdir = i0.ɵɵngDeclareDirective({
		minVersion: "14.0.0",
		version: "22.2.4",
		type: SatConfirmDialog,
		isStandalone: true,
		selector: "p-confirmdialog[satConfirmDialog]",
		ngImport: i0
	});
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.4",
	ngImport: i0,
	type: SatConfirmDialog,
	decorators: [{
		type: Directive,
		args: [{ selector: "p-confirmdialog[satConfirmDialog]" }]
	}]
});
const TONES = {
	success: {
		severity: "success",
		icon: "pi pi-check-circle sat-confirm-icon-success",
		header: "Confirm",
		acceptLabel: "Confirm"
	},
	info: {
		severity: "info",
		icon: "pi pi-info-circle sat-confirm-icon-info",
		header: "Confirm",
		acceptLabel: "OK"
	},
	warning: {
		severity: "warn",
		icon: "pi pi-exclamation-triangle sat-confirm-icon-warning",
		header: "Are you sure?",
		acceptLabel: "Continue"
	},
	danger: {
		severity: "danger",
		icon: "pi pi-times-circle sat-confirm-icon-danger",
		header: "Are you sure?",
		acceptLabel: "Delete"
	}
};
var SatConfirmation = class SatConfirmation {
	confirmation = inject(ConfirmationService);
	success(options) {
		this.open("success", options);
	}
	info(options) {
		this.open("info", options);
	}
	warning(options) {
		this.open("warning", options);
	}
	danger(options) {
		this.open("danger", options);
	}
	open(tone, options) {
		const { severity, ...defaults } = TONES[tone];
		this.confirmation.confirm({
			rejectLabel: "Cancel",
			...defaults,
			...options,
			acceptButtonProps: {
				severity,
				...options.acceptButtonProps
			}
		});
	}
	static ɵfac = i0.ɵɵngDeclareFactory({
		minVersion: "12.0.0",
		version: "22.2.4",
		ngImport: i0,
		type: SatConfirmation,
		deps: [],
		target: i0.ɵɵFactoryTarget.Service
	});
	static ɵprov = i0.ɵɵngDeclareService({
		minVersion: "22.0.0",
		version: "22.2.4",
		ngImport: i0,
		type: SatConfirmation
	});
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.4",
	ngImport: i0,
	type: SatConfirmation,
	decorators: [{ type: Service }]
});
var SatTextarea = class SatTextarea extends Textarea {
	status = input(null, ...ngDevMode ? [{ debugName: "status" }] : /* istanbul ignore next */ []);
	dotColor = computed(() => {
		const status = this.status();
		return status ? SAT_DOT_COLORS[status] : null;
	}, ...ngDevMode ? [{ debugName: "dotColor" }] : /* istanbul ignore next */ []);
	static ɵfac = i0.ɵɵngDeclareFactory({
		minVersion: "12.0.0",
		version: "22.2.4",
		ngImport: i0,
		type: SatTextarea,
		deps: null,
		target: i0.ɵɵFactoryTarget.Directive
	});
	static ɵdir = i0.ɵɵngDeclareDirective({
		minVersion: "17.1.0",
		version: "22.2.4",
		type: SatTextarea,
		isStandalone: true,
		selector: "textarea[satTextarea]",
		inputs: { status: {
			classPropertyName: "status",
			publicName: "status",
			isSignal: true,
			isRequired: false,
			transformFunction: null
		} },
		host: { properties: {
			"attr.data-sat-status": "status()",
			"style.--sat-dot-color": "dotColor()"
		} },
		providers: [TextareaStyle, {
			provide: PARENT_INSTANCE,
			useExisting: SatTextarea
		}],
		usesInheritance: true,
		hostDirectives: [{ directive: i1.Bind }],
		ngImport: i0
	});
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.4",
	ngImport: i0,
	type: SatTextarea,
	decorators: [{
		type: Directive,
		args: [{
			selector: "textarea[satTextarea]",
			providers: [TextareaStyle, {
				provide: PARENT_INSTANCE,
				useExisting: SatTextarea
			}],
			hostDirectives: [Bind],
			host: {
				"[attr.data-sat-status]": "status()",
				"[style.--sat-dot-color]": "dotColor()"
			}
		}]
	}],
	propDecorators: { status: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "status",
			required: false
		}]
	}] }
});
var SatStatus = class SatStatus {
	status = input(null, ...ngDevMode ? [{ debugName: "status" }] : /* istanbul ignore next */ []);
	dotColor = computed(() => {
		const status = this.status();
		return status ? SAT_DOT_COLORS[status] : null;
	}, ...ngDevMode ? [{ debugName: "dotColor" }] : /* istanbul ignore next */ []);
	static ɵfac = i0.ɵɵngDeclareFactory({
		minVersion: "12.0.0",
		version: "22.2.4",
		ngImport: i0,
		type: SatStatus,
		deps: [],
		target: i0.ɵɵFactoryTarget.Directive
	});
	static ɵdir = i0.ɵɵngDeclareDirective({
		minVersion: "17.1.0",
		version: "22.2.4",
		type: SatStatus,
		isStandalone: true,
		inputs: { status: {
			classPropertyName: "status",
			publicName: "status",
			isSignal: true,
			isRequired: false,
			transformFunction: null
		} },
		host: { properties: {
			"attr.data-sat-status": "status()",
			"style.--sat-dot-color": "dotColor()"
		} },
		ngImport: i0
	});
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.4",
	ngImport: i0,
	type: SatStatus,
	decorators: [{
		type: Directive,
		args: [{ host: {
			"[attr.data-sat-status]": "status()",
			"[style.--sat-dot-color]": "dotColor()"
		} }]
	}],
	propDecorators: { status: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "status",
			required: false
		}]
	}] }
});
var SatSelect = class SatSelect extends SatStatus {
	static ɵfac = i0.ɵɵngDeclareFactory({
		minVersion: "12.0.0",
		version: "22.2.4",
		ngImport: i0,
		type: SatSelect,
		deps: null,
		target: i0.ɵɵFactoryTarget.Directive
	});
	static ɵdir = i0.ɵɵngDeclareDirective({
		minVersion: "14.0.0",
		version: "22.2.4",
		type: SatSelect,
		isStandalone: true,
		selector: "p-select[satSelect]",
		usesInheritance: true,
		ngImport: i0
	});
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.4",
	ngImport: i0,
	type: SatSelect,
	decorators: [{
		type: Directive,
		args: [{ selector: "p-select[satSelect]" }]
	}]
});
var SatMultiSelect = class SatMultiSelect extends SatStatus {
	static ɵfac = i0.ɵɵngDeclareFactory({
		minVersion: "12.0.0",
		version: "22.2.4",
		ngImport: i0,
		type: SatMultiSelect,
		deps: null,
		target: i0.ɵɵFactoryTarget.Directive
	});
	static ɵdir = i0.ɵɵngDeclareDirective({
		minVersion: "14.0.0",
		version: "22.2.4",
		type: SatMultiSelect,
		isStandalone: true,
		selector: "p-multiselect[satMultiSelect], p-multi-select[satMultiSelect]",
		usesInheritance: true,
		ngImport: i0
	});
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.4",
	ngImport: i0,
	type: SatMultiSelect,
	decorators: [{
		type: Directive,
		args: [{ selector: "p-multiselect[satMultiSelect], p-multi-select[satMultiSelect]" }]
	}]
});
var SatAutoComplete = class SatAutoComplete extends SatStatus {
	static ɵfac = i0.ɵɵngDeclareFactory({
		minVersion: "12.0.0",
		version: "22.2.4",
		ngImport: i0,
		type: SatAutoComplete,
		deps: null,
		target: i0.ɵɵFactoryTarget.Directive
	});
	static ɵdir = i0.ɵɵngDeclareDirective({
		minVersion: "14.0.0",
		version: "22.2.4",
		type: SatAutoComplete,
		isStandalone: true,
		selector: "p-autocomplete[satAutoComplete], p-auto-complete[satAutoComplete]",
		usesInheritance: true,
		ngImport: i0
	});
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.4",
	ngImport: i0,
	type: SatAutoComplete,
	decorators: [{
		type: Directive,
		args: [{ selector: "p-autocomplete[satAutoComplete], p-auto-complete[satAutoComplete]" }]
	}]
});
var SatDatePicker = class SatDatePicker extends SatStatus {
	static ɵfac = i0.ɵɵngDeclareFactory({
		minVersion: "12.0.0",
		version: "22.2.4",
		ngImport: i0,
		type: SatDatePicker,
		deps: null,
		target: i0.ɵɵFactoryTarget.Directive
	});
	static ɵdir = i0.ɵɵngDeclareDirective({
		minVersion: "14.0.0",
		version: "22.2.4",
		type: SatDatePicker,
		isStandalone: true,
		selector: "p-datepicker[satDatePicker], p-date-picker[satDatePicker]",
		usesInheritance: true,
		ngImport: i0
	});
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.4",
	ngImport: i0,
	type: SatDatePicker,
	decorators: [{
		type: Directive,
		args: [{ selector: "p-datepicker[satDatePicker], p-date-picker[satDatePicker]" }]
	}]
});
var SatInputNumber = class SatInputNumber extends SatStatus {
	static ɵfac = i0.ɵɵngDeclareFactory({
		minVersion: "12.0.0",
		version: "22.2.4",
		ngImport: i0,
		type: SatInputNumber,
		deps: null,
		target: i0.ɵɵFactoryTarget.Directive
	});
	static ɵdir = i0.ɵɵngDeclareDirective({
		minVersion: "14.0.0",
		version: "22.2.4",
		type: SatInputNumber,
		isStandalone: true,
		selector: "p-inputnumber[satInputNumber], p-input-number[satInputNumber]",
		usesInheritance: true,
		ngImport: i0
	});
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.4",
	ngImport: i0,
	type: SatInputNumber,
	decorators: [{
		type: Directive,
		args: [{ selector: "p-inputnumber[satInputNumber], p-input-number[satInputNumber]" }]
	}]
});
var SatCascadeSelect = class SatCascadeSelect extends SatStatus {
	static ɵfac = i0.ɵɵngDeclareFactory({
		minVersion: "12.0.0",
		version: "22.2.4",
		ngImport: i0,
		type: SatCascadeSelect,
		deps: null,
		target: i0.ɵɵFactoryTarget.Directive
	});
	static ɵdir = i0.ɵɵngDeclareDirective({
		minVersion: "14.0.0",
		version: "22.2.4",
		type: SatCascadeSelect,
		isStandalone: true,
		selector: "p-cascadeselect[satCascadeSelect], p-cascade-select[satCascadeSelect]",
		usesInheritance: true,
		ngImport: i0
	});
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.4",
	ngImport: i0,
	type: SatCascadeSelect,
	decorators: [{
		type: Directive,
		args: [{ selector: "p-cascadeselect[satCascadeSelect], p-cascade-select[satCascadeSelect]" }]
	}]
});
var SatTreeSelect = class SatTreeSelect extends SatStatus {
	static ɵfac = i0.ɵɵngDeclareFactory({
		minVersion: "12.0.0",
		version: "22.2.4",
		ngImport: i0,
		type: SatTreeSelect,
		deps: null,
		target: i0.ɵɵFactoryTarget.Directive
	});
	static ɵdir = i0.ɵɵngDeclareDirective({
		minVersion: "14.0.0",
		version: "22.2.4",
		type: SatTreeSelect,
		isStandalone: true,
		selector: "p-treeselect[satTreeSelect], p-tree-select[satTreeSelect]",
		usesInheritance: true,
		ngImport: i0
	});
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.4",
	ngImport: i0,
	type: SatTreeSelect,
	decorators: [{
		type: Directive,
		args: [{ selector: "p-treeselect[satTreeSelect], p-tree-select[satTreeSelect]" }]
	}]
});
const ICONS = {
	success: "check",
	info: "info-circle",
	warn: "exclamation-triangle",
	error: "times-circle"
};
const RING_LENGTH = 56.55;
var SatToastMessage = class SatToastMessage {
	message = input.required(...ngDevMode ? [{ debugName: "message" }] : /* istanbul ignore next */ []);
	life = input(3e3, ...ngDevMode ? [{ debugName: "life" }] : /* istanbul ignore next */ []);
	countdown = input(false, {
		...ngDevMode ? { debugName: "countdown" } : /* istanbul ignore next */ {},
		transform: booleanAttribute
	});
	classes = ToastClasses;
	ringLength = RING_LENGTH;
	icon = computed(() => ICONS[this.message().severity ?? ""] ?? "", ...ngDevMode ? [{ debugName: "icon" }] : /* istanbul ignore next */ []);
	duration = computed(() => {
		const message = this.message();
		return (this.countdown() || message.data?.countdown === true) && !message.sticky ? message.life || this.life() || 0 : 0;
	}, ...ngDevMode ? [{ debugName: "duration" }] : /* istanbul ignore next */ []);
	static ɵfac = i0.ɵɵngDeclareFactory({
		minVersion: "12.0.0",
		version: "22.2.4",
		ngImport: i0,
		type: SatToastMessage,
		deps: [],
		target: i0.ɵɵFactoryTarget.Component
	});
	static ɵcmp = i0.ɵɵngDeclareComponent({
		minVersion: "17.0.0",
		version: "22.2.4",
		type: SatToastMessage,
		isStandalone: true,
		selector: "sat-toast-message",
		inputs: {
			message: {
				classPropertyName: "message",
				publicName: "message",
				isSignal: true,
				isRequired: true,
				transformFunction: null
			},
			life: {
				classPropertyName: "life",
				publicName: "life",
				isSignal: true,
				isRequired: false,
				transformFunction: null
			},
			countdown: {
				classPropertyName: "countdown",
				publicName: "countdown",
				isSignal: true,
				isRequired: false,
				transformFunction: null
			}
		},
		host: { styleAttribute: "display: contents" },
		ngImport: i0,
		template: `
    @if (message().icon) {
      <span [class]="classes.messageIcon + ' ' + message().icon"></span>
    } @else {
      @switch (icon()) {
        @case ('check') { <svg data-p-icon="check" [class]="classes.messageIcon" aria-hidden="true" /> }
        @case ('info-circle') { <svg data-p-icon="info-circle" [class]="classes.messageIcon" aria-hidden="true" /> }
        @case ('exclamation-triangle') { <svg data-p-icon="exclamation-triangle" [class]="classes.messageIcon" aria-hidden="true" /> }
        @case ('times-circle') { <svg data-p-icon="times-circle" [class]="classes.messageIcon" aria-hidden="true" /> }
      }
    }
    <div [class]="classes.messageText">
      <div [class]="classes.summary">{{ message().summary }}</div>
      <div [class]="classes.detail">{{ message().detail }}</div>
    </div>
    @if (duration(); as ms) {
      <svg class="sat-toast-ring" viewBox="0 0 20 20" aria-hidden="true" [style.--sat-toast-ring-ms.ms]="ms">
        <circle cx="10" cy="10" r="9" fill="none" stroke="currentColor" stroke-width="2" [attr.stroke-dasharray]="ringLength" />
      </svg>
    }
  `,
		isInline: true,
		dependencies: [
			{
				kind: "component",
				type: CheckIcon,
				selector: "[data-p-icon=\"check\"]"
			},
			{
				kind: "component",
				type: InfoCircleIcon,
				selector: "[data-p-icon=\"info-circle\"]"
			},
			{
				kind: "component",
				type: ExclamationTriangleIcon,
				selector: "[data-p-icon=\"exclamation-triangle\"]"
			},
			{
				kind: "component",
				type: TimesCircleIcon,
				selector: "[data-p-icon=\"times-circle\"]"
			}
		],
		changeDetection: i0.ChangeDetectionStrategy.OnPush
	});
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.4",
	ngImport: i0,
	type: SatToastMessage,
	decorators: [{
		type: Component,
		args: [{
			selector: "sat-toast-message",
			imports: [
				CheckIcon,
				InfoCircleIcon,
				ExclamationTriangleIcon,
				TimesCircleIcon
			],
			changeDetection: ChangeDetectionStrategy.OnPush,
			host: { style: "display: contents" },
			template: `
    @if (message().icon) {
      <span [class]="classes.messageIcon + ' ' + message().icon"></span>
    } @else {
      @switch (icon()) {
        @case ('check') { <svg data-p-icon="check" [class]="classes.messageIcon" aria-hidden="true" /> }
        @case ('info-circle') { <svg data-p-icon="info-circle" [class]="classes.messageIcon" aria-hidden="true" /> }
        @case ('exclamation-triangle') { <svg data-p-icon="exclamation-triangle" [class]="classes.messageIcon" aria-hidden="true" /> }
        @case ('times-circle') { <svg data-p-icon="times-circle" [class]="classes.messageIcon" aria-hidden="true" /> }
      }
    }
    <div [class]="classes.messageText">
      <div [class]="classes.summary">{{ message().summary }}</div>
      <div [class]="classes.detail">{{ message().detail }}</div>
    </div>
    @if (duration(); as ms) {
      <svg class="sat-toast-ring" viewBox="0 0 20 20" aria-hidden="true" [style.--sat-toast-ring-ms.ms]="ms">
        <circle cx="10" cy="10" r="9" fill="none" stroke="currentColor" stroke-width="2" [attr.stroke-dasharray]="ringLength" />
      </svg>
    }
  `
		}]
	}],
	propDecorators: {
		message: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "message",
				required: true
			}]
		}],
		life: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "life",
				required: false
			}]
		}],
		countdown: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "countdown",
				required: false
			}]
		}]
	}
});
var SatToastService = class SatToastService {
	messages = inject(MessageService);
	success(summary, detail, options) {
		this.show({
			severity: "success",
			summary,
			detail,
			...options
		});
	}
	info(summary, detail, options) {
		this.show({
			severity: "info",
			summary,
			detail,
			...options
		});
	}
	warn(summary, detail, options) {
		this.show({
			severity: "warn",
			summary,
			detail,
			...options
		});
	}
	error(summary, detail, options) {
		this.show({
			severity: "error",
			summary,
			detail,
			...options
		});
	}
	show(message) {
		this.messages.add(message);
	}
	clear(key) {
		this.messages.clear(key);
	}
	static ɵfac = i0.ɵɵngDeclareFactory({
		minVersion: "12.0.0",
		version: "22.2.4",
		ngImport: i0,
		type: SatToastService,
		deps: [],
		target: i0.ɵɵFactoryTarget.Service
	});
	static ɵprov = i0.ɵɵngDeclareService({
		minVersion: "22.0.0",
		version: "22.2.4",
		ngImport: i0,
		type: SatToastService
	});
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.4",
	ngImport: i0,
	type: SatToastService,
	decorators: [{ type: Service }]
});
var SatPassword = class SatPassword extends PasswordDirective {
	status = input(null, ...ngDevMode ? [{ debugName: "status" }] : /* istanbul ignore next */ []);
	dotColor = computed(() => {
		const status = this.status();
		return status ? SAT_DOT_COLORS[status] : null;
	}, ...ngDevMode ? [{ debugName: "dotColor" }] : /* istanbul ignore next */ []);
	static ɵfac = i0.ɵɵngDeclareFactory({
		minVersion: "12.0.0",
		version: "22.2.4",
		ngImport: i0,
		type: SatPassword,
		deps: null,
		target: i0.ɵɵFactoryTarget.Directive
	});
	static ɵdir = i0.ɵɵngDeclareDirective({
		minVersion: "17.1.0",
		version: "22.2.4",
		type: SatPassword,
		isStandalone: true,
		selector: "input[satPassword]",
		inputs: { status: {
			classPropertyName: "status",
			publicName: "status",
			isSignal: true,
			isRequired: false,
			transformFunction: null
		} },
		host: { properties: {
			"attr.data-sat-status": "status()",
			"style.--sat-dot-color": "dotColor()"
		} },
		providers: [PasswordStyle, {
			provide: PARENT_INSTANCE,
			useExisting: SatPassword
		}],
		usesInheritance: true,
		hostDirectives: [{ directive: i1.Bind }],
		ngImport: i0
	});
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.4",
	ngImport: i0,
	type: SatPassword,
	decorators: [{
		type: Directive,
		args: [{
			selector: "input[satPassword]",
			providers: [PasswordStyle, {
				provide: PARENT_INSTANCE,
				useExisting: SatPassword
			}],
			hostDirectives: [Bind],
			host: {
				"[attr.data-sat-status]": "status()",
				"[style.--sat-dot-color]": "dotColor()"
			}
		}]
	}],
	propDecorators: { status: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "status",
			required: false
		}]
	}] }
});
var SatInputMask = class SatInputMask extends InputMaskDirective {
	static ɵfac = i0.ɵɵngDeclareFactory({
		minVersion: "12.0.0",
		version: "22.2.4",
		ngImport: i0,
		type: SatInputMask,
		deps: null,
		target: i0.ɵɵFactoryTarget.Directive
	});
	static ɵdir = i0.ɵɵngDeclareDirective({
		minVersion: "14.0.0",
		version: "22.2.4",
		type: SatInputMask,
		isStandalone: true,
		selector: "input[satInputMask]",
		providers: [InputMaskStyle, {
			provide: PARENT_INSTANCE,
			useExisting: SatInputMask
		}],
		usesInheritance: true,
		hostDirectives: [{
			directive: SatInputText,
			inputs: [
				"status",
				"status",
				"pSize",
				"pSize",
				"variant",
				"variant",
				"fluid",
				"fluid",
				"invalid",
				"invalid"
			]
		}],
		ngImport: i0
	});
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.4",
	ngImport: i0,
	type: SatInputMask,
	decorators: [{
		type: Directive,
		args: [{
			selector: "input[satInputMask]",
			providers: [InputMaskStyle, {
				provide: PARENT_INSTANCE,
				useExisting: SatInputMask
			}],
			hostDirectives: [{
				directive: SatInputText,
				inputs: [
					"status",
					"pSize",
					"variant",
					"fluid",
					"invalid"
				]
			}]
		}]
	}]
});
export { SAT_DOT_COLORS, SatAutoComplete, SatCascadeSelect, SatConfirmDialog, SatConfirmation, SatDatePicker, SatInputMask, SatInputNumber, SatInputText, SatLabel, SatMultiSelect, SatPassword, SatSelect, SatTextarea, SatToastMessage, SatToastService, SatTreeSelect };

//# sourceMappingURL=sat-prime-ui.mjs.map