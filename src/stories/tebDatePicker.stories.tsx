import React, { useState } from 'react';
import { type ComponentMeta, type ComponentStory } from '@storybook/react';
import { TebDatePicker } from '../components';
import { TebDatePickerProps } from '../utils/props';
import { InputSize } from '../utils';

export default {
  title: 'Components/TebDatePicker',
  component: TebDatePicker,
  argTypes: {
    label: { control: 'text' },
    tabIndex: { control: 'number' },
    assistiveText: { control: 'text' },
    error: { control: 'boolean' },
    open: { control: 'boolean' },
    disablePast: { control: 'boolean' },
    disableFuture: { control: 'boolean' },
    disableHighlightToday: { control: 'boolean' },
    clearable: { control: 'boolean' },
    disabled: { control: 'boolean' },
    readOnly: { control: 'boolean' },
    width: { control: 'text' },
    margin: { control: 'text' },
    size: {
      control: 'select',
      options: [InputSize.small, InputSize.medium, InputSize.large],
    },
    value: { table: { disable: true } },
    onChange: { action: 'onChange' },
    onOpen: { action: 'onOpen' },
    onClose: { action: 'onClose' },
    onError: { action: 'onError' },
  },
} as ComponentMeta<typeof TebDatePicker>;

const Template: ComponentStory<typeof TebDatePicker> = (args: TebDatePickerProps) => {
  const [value, setValue] = useState<Date | null>(args.value ?? null);

  return (
    <div style={{ backgroundColor: '#fff', padding: 8 }}>
      <TebDatePicker
        {...args}
        value={value}
        onChange={(date) => {
          args.onChange?.(date);
          setValue(date);
        }}
      />
    </div>
  );
};

export const Default = Template.bind({});
Default.args = {
  label: 'Tarih Seçiniz',
  open: false,
  error: false,
  tabIndex: 0,
  assistiveText: '',
  disablePast: false,
  disableFuture: false,
  disableHighlightToday: false,
  size: InputSize.medium,
  clearable: true,
  disabled: false,
  readOnly: false,
  width: '320px',
  margin: 0,
};

export const WithError = Template.bind({});
WithError.args = {
  ...Default.args,
  error: true,
  assistiveText: 'Geçersiz tarih girdiniz',
};

export const DisablePast = Template.bind({});
DisablePast.args = {
  ...Default.args,
  label: 'Gelecek Tarih',
  disablePast: true,
  assistiveText: 'Geçmiş tarihler seçilemez',
};

export const WithValue = Template.bind({});
WithValue.args = {
  ...Default.args,
  value: new Date(),
};

export const MediumSize = Template.bind({});
MediumSize.args = {
  ...Default.args,
  size: InputSize.medium,
  label: 'Tarih (Medium)',
};

export const LargeSize = Template.bind({});
LargeSize.args = {
  ...Default.args,
  size: InputSize.large,
  label: 'Tarih (Large)',
};

export const Disabled = Template.bind({});
Disabled.args = {
  ...Default.args,
  disabled: true,
  value: new Date(),
  label: 'Tarih (Disabled)',
};
