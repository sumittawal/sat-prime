import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { InputText } from 'primeng/inputtext';
import { Tab, TabList, TabPanel, TabPanels, Tabs } from 'primeng/tabs';
import SignaturePad from 'signature_pad';

type SatSignatureMode = 'draw' | 'upload' | 'type';

const UPLOAD_TYPES = ['image/png', 'image/jpeg'];
const UPLOAD_MAX_BYTES = 2 * 1024 * 1024;
const UPLOAD_MAX_WIDTH = 1200;

let nextId = 0;

/**
 * Collects a signature (drawn, uploaded or typed), shows it as a preview and
 * emits it as a PNG `File` once the user accepts. It never uploads anything
 * itself. Not a form control: it owns no model.
 */
@Component({
  selector: 'sat-signature',
  imports: [ButtonModule, InputText, Tabs, TabList, Tab, TabPanels, TabPanel],
  template: `
    <p-tabs [value]="mode()" (valueChange)="setMode($event)">
      <p-tablist>
        <p-tab value="draw" [disabled]="isAccepted()">Draw</p-tab>
        <p-tab value="upload" [disabled]="isAccepted()">Upload image</p-tab>
        <p-tab value="type" [disabled]="isAccepted()">Type name</p-tab>
      </p-tablist>
      <p-tabpanels style="padding-inline: 0">
        <p-tabpanel value="draw">
          <canvas
            #canvas
            class="sat-signature-surface sat-signature-canvas"
            role="img"
            aria-label="Signature drawing area. If you cannot draw, use Upload image or Type name."
          ></canvas>
        </p-tabpanel>
        <p-tabpanel value="upload">
          <label [for]="id + '-file'">Signature image (PNG or JPEG, up to 2 MB)</label>
          <input
            #fileInput
            type="file"
            [id]="id + '-file'"
            accept="image/png,image/jpeg"
            [disabled]="isAccepted()"
            (change)="selectFile(fileInput.files?.[0])"
          />
        </p-tabpanel>
        <p-tabpanel value="type">
          <label [for]="id + '-name'">Your name</label>
          <input
            #nameInput
            pInputText
            [id]="id + '-name'"
            maxlength="60"
            autocomplete="name"
            [value]="typed()"
            [disabled]="isAccepted()"
            (input)="type(nameInput.value)"
          />
          @if (typed()) {
            <div class="sat-signature-surface sat-signature-typed" aria-hidden="true">
              {{ typed() }}
            </div>
          }
        </p-tabpanel>
      </p-tabpanels>
    </p-tabs>

    @if (!isAccepted()) {
      <div class="sat-signature-actions">
        <p-button
          class="sat-signature-clear"
          label="Clear"
          severity="secondary"
          text
          [disabled]="!hasInput()"
          (onClick)="clear()"
        />
        <p-button
          class="sat-signature-make"
          label="Preview"
          [disabled]="!hasInput()"
          (onClick)="createPreview()"
        />
      </div>
    }

    <div role="status" aria-live="polite">
      @if (error()) {
        <p class="sat-signature-error">{{ error() }}</p>
      } @else if (isAccepted()) {
        <p>Accepted</p>
      } @else if (stale()) {
        <p>Preview is out of date. Press Preview again.</p>
      }
    </div>

    @if (preview(); as current) {
      <img
        class="sat-signature-surface sat-signature-preview"
        [src]="current.url"
        alt="Signature preview"
      />
      <div class="sat-signature-actions">
        @if (isAccepted()) {
          <p-button
            class="sat-signature-resign"
            label="Re-sign"
            severity="secondary"
            (onClick)="resign()"
          />
        } @else {
          <p-button
            class="sat-signature-clear-preview"
            label="Clear preview"
            severity="secondary"
            text
            (onClick)="clearPreview()"
          />
          <p-button
            class="sat-signature-retry"
            label="Retry"
            severity="secondary"
            (onClick)="retry()"
          />
          <p-button
            class="sat-signature-accept"
            label="Accept"
            [disabled]="stale()"
            (onClick)="accept()"
          />
        }
      </div>
    }
  `,
  styles: `
    :host {
      display: grid;
      gap: 0.75rem;
    }
    p-tabpanel label {
      display: block;
      margin-block-end: 0.5rem;
    }
    /* Ink is dark, so the signing and preview surfaces stay white in both schemes. */
    .sat-signature-surface {
      box-sizing: border-box;
      inline-size: 100%;
      background: #fff;
      color: #000;
      border: 1px solid var(--p-content-border-color, #e2e8f0);
      border-radius: var(--p-content-border-radius, 6px);
    }
    .sat-signature-canvas {
      display: block;
      block-size: 12rem;
      touch-action: none;
    }
    .sat-signature-typed {
      margin-block-start: 0.75rem;
      padding: 1rem;
      font: 3rem cursive;
      overflow-wrap: anywhere;
    }
    .sat-signature-preview {
      block-size: 12rem;
      object-fit: contain;
    }
    .sat-signature-actions {
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-end;
      gap: 0.5rem;
    }
    .sat-signature-error {
      color: light-dark(var(--p-red-600, #dc2626), var(--p-red-400, #f87171));
    }
    [role='status'] p {
      margin: 0;
    }
  `,
})
export class SatSignature {
  /** The accepted signature as a PNG; the host app uploads it. */
  readonly accepted = output<File>();
  /** An accepted signature was discarded through Re-sign; drop any earlier upload. */
  readonly cleared = output<void>();

  protected readonly id = `sat-signature-${nextId++}`;
  protected readonly mode = signal<SatSignatureMode>('draw');
  protected readonly typed = signal('');
  protected readonly isAccepted = signal(false);
  protected readonly error = signal('');
  private readonly drawn = signal(false);
  private readonly upload = signal<File | null>(null);
  /** Bumped on every input change, so older previews can be told apart. */
  private readonly revision = signal(0);
  protected readonly preview = signal<{ file: File; url: string; revision: number } | null>(null);

  protected readonly hasInput = computed(() => {
    switch (this.mode()) {
      case 'draw':
        return this.drawn();
      case 'upload':
        return this.upload() !== null;
      case 'type':
        return this.typed().trim() !== '';
    }
  });
  protected readonly stale = computed(() => {
    const preview = this.preview();
    return preview !== null && preview.revision !== this.revision();
  });

  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly fileInput = viewChild.required<ElementRef<HTMLInputElement>>('fileInput');
  private pad?: SignaturePad;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const canvas = this.canvas().nativeElement;
      const pad = new SignaturePad(canvas, { penColor: '#000' });
      this.pad = pad;
      pad.addEventListener('beginStroke', () => this.changed());
      pad.addEventListener('endStroke', () => this.drawn.set(true));

      // The backing store must match the displayed size, or strokes land off the pointer.
      const observer =
        typeof ResizeObserver === 'undefined'
          ? undefined
          : new ResizeObserver(() => this.fitCanvas());
      observer?.observe(canvas);
      destroyRef.onDestroy(() => {
        observer?.disconnect();
        pad.off();
      });
    });
  }

  protected setMode(mode: unknown): void {
    if (this.isAccepted() || mode === this.mode()) return;
    this.mode.set(mode as SatSignatureMode);
    this.clearPreview();
  }

  protected type(name: string): void {
    this.typed.set(name);
    this.changed();
  }

  protected selectFile(file: File | undefined): void {
    this.changed();
    this.upload.set(null);
    if (!file) return;
    if (!UPLOAD_TYPES.includes(file.type) || file.size > UPLOAD_MAX_BYTES) {
      this.error.set('Choose a PNG or JPEG image of 2 MB or less.');
      this.fileInput().nativeElement.value = '';
      return;
    }
    this.upload.set(file);
  }

  protected clear(): void {
    switch (this.mode()) {
      case 'draw':
        this.clearDrawing();
        break;
      case 'upload':
        this.clearUpload();
        break;
      case 'type':
        this.typed.set('');
    }
    this.changed();
  }

  protected async createPreview(): Promise<void> {
    if (!this.hasInput() || this.isAccepted()) return;
    this.error.set('');
    const revision = this.revision();
    try {
      const canvas = await this.render();
      const url = canvas.toDataURL('image/png');
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
      if (!blob) throw new Error('empty canvas');
      // The input moved on while rendering: drop this result.
      if (revision !== this.revision()) return;
      this.preview.set({
        file: new File([blob], 'signature.png', { type: 'image/png' }),
        url,
        revision,
      });
    } catch {
      if (revision === this.revision())
        this.error.set('Could not create the preview. Try another input.');
    }
  }

  protected clearPreview(): void {
    // Also cancels a preview that is still rendering.
    this.changed();
    this.preview.set(null);
  }

  protected retry(): void {
    this.clearDrawing();
    this.clearUpload();
    this.typed.set('');
    this.clearPreview();
  }

  protected accept(): void {
    const preview = this.preview();
    if (!preview || this.stale() || this.isAccepted()) return;
    this.isAccepted.set(true);
    this.pad?.off();
    this.accepted.emit(preview.file);
  }

  protected resign(): void {
    this.isAccepted.set(false);
    this.pad?.on();
    this.retry();
    this.cleared.emit();
  }

  private changed(): void {
    this.error.set('');
    this.revision.update((value) => value + 1);
  }

  private clearDrawing(): void {
    this.pad?.clear();
    this.drawn.set(false);
  }

  private clearUpload(): void {
    this.upload.set(null);
    this.fileInput().nativeElement.value = '';
  }

  private fitCanvas(): void {
    const canvas = this.canvas().nativeElement;
    const ratio = Math.max(window.devicePixelRatio || 1, 1);
    const width = Math.round(canvas.offsetWidth * ratio);
    const height = Math.round(canvas.offsetHeight * ratio);
    // A hidden tab measures 0; keep the drawing until it is visible again.
    if (!width || !height || (canvas.width === width && canvas.height === height)) return;
    canvas.width = width;
    canvas.height = height;
    canvas.getContext('2d')?.scale(ratio, ratio);
    this.pad?.redraw();
  }

  /** The current input as a canvas. */
  private async render(): Promise<HTMLCanvasElement> {
    if (this.mode() === 'draw') return this.canvas().nativeElement;

    const canvas = this.canvas().nativeElement.ownerDocument.createElement('canvas');
    const upload = this.upload();
    if (this.mode() === 'upload' && upload) {
      const image = await createImageBitmap(upload);
      const scale = Math.min(1, UPLOAD_MAX_WIDTH / image.width);
      canvas.width = Math.round(image.width * scale);
      canvas.height = Math.round(image.height * scale);
      context(canvas).drawImage(image, 0, 0, canvas.width, canvas.height);
      image.close();
      return canvas;
    }

    canvas.width = 600;
    canvas.height = 200;
    const ctx = context(canvas);
    ctx.font = '64px cursive';
    ctx.fillStyle = '#000';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(this.typed().trim(), 300, 100, 560);
    return canvas;
  }
}

function context(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2d canvas is unavailable');
  return ctx;
}
