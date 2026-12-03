import type { Meta, StoryObj } from '@storybook/angular-vite';
import { SatSignature } from './sat-signature';

const doc = `\`SatSignature\` collects a signature, previews it and emits a PNG \`File\` when the user accepts. It does not upload; the host app does. Drawing uses [signature_pad](https://www.npmjs.com/package/signature_pad), a peer dependency.

### Usage

\`\`\`html
<sat-signature (accepted)="upload($event)" (cleared)="discardUpload()" />
\`\`\`

### Outputs

| Output | Type | Description |
|---|---|---|
| \`accepted\` | \`File\` | The previewed signature as \`signature.png\`. |
| \`cleared\` | \`void\` | **Re-sign** discarded an accepted signature. |

### Notes

- **Preview** creates the preview; changing the input afterwards disables **Accept** until it is previewed again.
- **Clear** empties the current tab. **Clear preview** removes only the preview. **Retry** removes preview and all input.
- Switching tabs removes the preview.
- Upload accepts PNG or JPEG up to 2 MB. Typed names use the system cursive font, so they vary by device.
- Upload and Type are the keyboard-accessible alternatives to drawing.
- It is not a form control.
`;

const meta: Meta = {
  title: 'UI/SatSignature',
  tags: ['autodocs'],
  parameters: { layout: 'centered', docs: { description: { component: doc } } },
};

export default meta;

export const Default: StoryObj = {
  render: () => ({
    moduleMetadata: { imports: [SatSignature] },
    styles: ['.sat-story { width: min(32rem, 90vw); }'],
    props: { name: '' },
    template: `
      <div class="sat-story">
        <sat-signature (accepted)="name = $event.name + ' (' + $event.size + ' bytes)'" (cleared)="name = ''" />
        <p>{{ name }}</p>
      </div>
    `,
  }),
};
