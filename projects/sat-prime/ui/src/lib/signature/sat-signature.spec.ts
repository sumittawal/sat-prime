import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SatSignature } from './sat-signature';

describe('SatSignature', () => {
  let fixture: ComponentFixture<SatSignature>;
  let emitted: File[];
  let cleared: number;

  beforeEach(async () => {
    // jsdom has no ResizeObserver, which PrimeNG's tab list needs.
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
    // jsdom has no canvas: stub just what the component and signature_pad call.
    const ctx = new Proxy(
      {},
      {
        get: (target: Record<string | symbol, unknown>, key) =>
          key in target ? target[key] : () => {},
      },
    );
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx as never);
    vi.spyOn(HTMLCanvasElement.prototype, 'toDataURL').mockReturnValue(
      'data:image/png;base64,AAAA',
    );
    vi.spyOn(HTMLCanvasElement.prototype, 'toBlob').mockImplementation((done) =>
      done(new Blob(['png'], { type: 'image/png' })),
    );

    fixture = TestBed.createComponent(SatSignature);
    emitted = [];
    cleared = 0;
    fixture.componentInstance.accepted.subscribe((file) => emitted.push(file));
    fixture.componentInstance.cleared.subscribe(() => cleared++);
    await fixture.whenStable();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  const el = (): HTMLElement => fixture.nativeElement;
  const button = (name: string) =>
    el().querySelector<HTMLButtonElement>(`.sat-signature-${name} button`);
  const preview = () => el().querySelector('img.sat-signature-preview');
  const settle = async () => {
    await new Promise((resolve) => setTimeout(resolve));
    await fixture.whenStable();
  };
  const press = async (name: string) => {
    button(name)!.click();
    await settle();
  };
  const openTab = async (index: number) => {
    el().querySelectorAll<HTMLElement>('p-tab')[index].click();
    await settle();
  };
  const typeName = async (name: string) => {
    const input = el().querySelector<HTMLInputElement>('input[autocomplete="name"]')!;
    input.value = name;
    input.dispatchEvent(new Event('input'));
    await settle();
  };
  const stroke = async () => {
    const pad = (fixture.componentInstance as unknown as { pad: EventTarget }).pad;
    pad.dispatchEvent(new CustomEvent('beginStroke'));
    pad.dispatchEvent(new CustomEvent('endStroke'));
    await settle();
  };
  const chooseFile = async (file: File) => {
    const input = el().querySelector<HTMLInputElement>('input[type="file"]')!;
    Object.defineProperty(input, 'files', { configurable: true, value: [file] });
    input.dispatchEvent(new Event('change'));
    await settle();
  };

  it('starts with nothing to preview and no preview buttons', () => {
    expect(button('make')!.disabled).toBe(true);
    expect(button('clear')!.disabled).toBe(true);
    expect(preview()).toBeNull();
    expect(button('clear-preview')).toBeNull();
  });

  it('previews a drawing and emits a PNG only on Accept', async () => {
    await stroke();
    await press('make');
    expect(preview()).not.toBeNull();
    expect(emitted).toHaveLength(0);

    await press('accept');
    expect(emitted.map((file) => [file.name, file.type])).toEqual([['signature.png', 'image/png']]);
    expect(button('make')).toBeNull();
    expect(button('clear-preview')).toBeNull();

    await press('resign');
    expect(cleared).toBe(1);
    expect(preview()).toBeNull();
    expect(button('make')!.disabled).toBe(true);
  });

  it('blocks Accept once the input changes after previewing', async () => {
    await stroke();
    await press('make');
    await stroke();
    expect(button('accept')!.disabled).toBe(true);
    expect(el().textContent).toContain('out of date');

    await press('make');
    expect(button('accept')!.disabled).toBe(false);
  });

  it('Clear preview keeps the input, Retry removes it', async () => {
    await openTab(2);
    await typeName('Ada');
    await press('make');
    await press('clear-preview');
    expect(preview()).toBeNull();
    expect(button('make')!.disabled).toBe(false);

    await press('make');
    await press('retry');
    expect(preview()).toBeNull();
    expect(button('make')!.disabled).toBe(true);
  });

  it('Clear empties the input and leaves the preview out of date', async () => {
    await stroke();
    await press('make');
    await press('clear');
    expect(button('make')!.disabled).toBe(true);
    expect(button('accept')!.disabled).toBe(true);
  });

  it('removes the preview when switching tabs', async () => {
    await stroke();
    await press('make');
    await openTab(2);
    expect(preview()).toBeNull();
    await openTab(0);
    expect(button('make')!.disabled).toBe(false);
  });

  it('rejects uploads of the wrong type or size', async () => {
    await openTab(1);
    await chooseFile(new File(['x'], 'a.svg', { type: 'image/svg+xml' }));
    expect(el().textContent).toContain('PNG or JPEG');
    expect(button('make')!.disabled).toBe(true);

    await chooseFile(
      new File([new Uint8Array(2 * 1024 * 1024 + 1)], 'big.png', { type: 'image/png' }),
    );
    expect(button('make')!.disabled).toBe(true);
  });

  it('converts an uploaded image, and reports one that cannot be decoded', async () => {
    const decode = vi
      .fn()
      .mockRejectedValueOnce(new Error('bad'))
      .mockResolvedValue({ width: 10, height: 5, close: () => {} });
    vi.stubGlobal('createImageBitmap', decode);
    await openTab(1);
    await chooseFile(new File(['x'], 'a.jpg', { type: 'image/jpeg' }));
    await press('make');
    expect(preview()).toBeNull();
    expect(el().textContent).toContain('Could not create the preview');

    await press('make');
    expect(preview()).not.toBeNull();
  });
});
