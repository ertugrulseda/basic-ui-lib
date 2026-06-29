import React, { useState } from 'react';
import { useArgs } from '@storybook/client-api'; 
import { type ComponentMeta, type ComponentStory } from '@storybook/react';
import { TebRadioButton } from '../components';
import { TebRadioButtonProps } from '../utils/props';

export default {
  title: 'Components/TebRadioButton',
  component: TebRadioButton,
  argTypes: {
    id: { control: 'text' },
    name: { control: 'text' },
    label: { control: 'text' },
    checked: { control: 'boolean' },
    error: { control: 'boolean' },
    disabled: { control: 'boolean' },
    readonly: { control: 'boolean' },
    tabIndex: { control: 'number' },
    onChange: { action: 'onChange' },
  },
} as ComponentMeta<typeof TebRadioButton>;

// ─── Tekil radio ─────────────────────────────────────────────────────────────
export const Default: ComponentStory<typeof TebRadioButton> = (args: TebRadioButtonProps) => {
 
  const [, updateArgs] = useArgs();

  return (
    <div style={{ backgroundColor: '#fff', padding: 8 }}>
      <TebRadioButton
        {...args}
        onChange={(val) => {
          updateArgs({ checked: val });
        }}
      />
    </div>
  );
};

Default.args = {
  id: 'radio-default',
  name: 'radio-group',
  label: 'Seçenek',
  checked: false,
  error: false,
  disabled: false,
  readonly: false,
  tabIndex: 0,
};

// ─── Seçili ──────────────────────────────────────────────────────────────────
export const Checked: ComponentStory<typeof TebRadioButton> = (args: TebRadioButtonProps) => (
  <div style={{ backgroundColor: '#fff', padding: 24 }}>
    <TebRadioButton {...args} />
  </div>
);

Checked.args = {
  ...Default.args,
  id: 'radio-checked',
  label: 'Seçili Seçenek',
  checked: true,
};

// ─── Hata durumu ─────────────────────────────────────────────────────────────
export const WithError: ComponentStory<typeof TebRadioButton> = (args: TebRadioButtonProps) => (
  <div style={{ backgroundColor: '#fff', padding: 24 }}>
    <TebRadioButton {...args} />
  </div>
);

WithError.args = {
  ...Default.args,
  id: 'radio-error',
  label: 'Hatalı Seçenek',
  error: true,
};

// ─── Devre dışı ──────────────────────────────────────────────────────────────
export const Disabled: ComponentStory<typeof TebRadioButton> = (args: TebRadioButtonProps) => (
  <div style={{ backgroundColor: '#fff', padding: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
    <TebRadioButton {...args} label="Pasif (Seçilmemiş)" checked={false} />
    <TebRadioButton {...args} label="Pasif (Seçili)" checked={true} />
  </div>
);

Disabled.args = {
  ...Default.args,
  id: 'radio-disabled',
  disabled: true,
};

// ─── Salt okunur ─────────────────────────────────────────────────────────────
export const ReadOnly: ComponentStory<typeof TebRadioButton> = (args: TebRadioButtonProps) => (
  <div style={{ backgroundColor: '#fff', padding: 24 }}>
    <TebRadioButton {...args} />
  </div>
);

ReadOnly.args = {
  ...Default.args,
  id: 'radio-readonly',
  label: 'Salt Okunur',
  checked: true,
  readonly: true,
};

// ─── Radio grubu ─────────────────────────────────────────────────────────────
const OPTIONS = [
  { id: 'opt-1', label: 'Seçenek 1' },
  { id: 'opt-2', label: 'Seçenek 2' },
  { id: 'opt-3', label: 'Seçenek 3' },
];

export const RadioGroup: ComponentStory<typeof TebRadioButton> = () => {
  const [selected, setSelected] = useState<string>('opt-1');

  return (
    <div style={{ backgroundColor: '#fff', padding: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
      {OPTIONS.map(opt => (
        <TebRadioButton
          key={opt.id}
          id={opt.id}
          name="radio-group-example"
          label={opt.label}
          checked={selected === opt.id}
          tabIndex={0}
          onChange={() => setSelected(opt.id)}
        />
      ))}
    </div>
  );
};
