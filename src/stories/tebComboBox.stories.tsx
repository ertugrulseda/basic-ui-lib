import React, { useEffect } from 'react';
import { type ComponentMeta, type ComponentStory } from '@storybook/react';
import { TebCard, TebComboBox } from '../components';
import { TebComboBoxProps } from '../utils/props';
import { InputSize } from '../utils';
import { useArgs } from '@storybook/client-api';

export default {
  title: 'Components/TebComboBox',
  component: TebComboBox,
  argTypes: {
    id: { control: 'text' },
    tabIndex: { control: 'number' },
    prefix: { table: { disable: true } },
    suffix: { table: { disable: true } },
    icon: { table: { disable: true } },
    placeholder: { control: 'text' },
    assistiveText: { control: 'text' },
    error: { control: 'boolean' },
    multiple: { control: 'boolean' },
    disabled: { control: 'boolean' },
    inputType: { table: { disable: true } },
    name:{control:'text'},
    margin:{control:'text'},
    useChips:{control:'boolean'}
  },
  parameters: {
    controls: {
      exclude: ['onOpen', 'onClose'],
    },
  },
} as ComponentMeta<typeof TebComboBox>;

export const BasicCombobox: ComponentStory<typeof TebComboBox> = (
  args: TebComboBoxProps,
) => {
  return (
    <div
      style={{
        backgroundColor: '#fff',
      }}>
      <TebComboBox {...args} />
    </div>
  );
};

const comboboxOptions = [
  {
    id: '1',
    label: '1st Option',
    selected: true,
  },
  {
    id: '2',
    label: '2nd Option',
    selected: false,
  },
];
BasicCombobox.args = {
  id: 'teb-storybook-combobox',
  tabIndex: 1,
  options: comboboxOptions,
  placeholder: 'Label',
  assistiveText: 'Helper',
  multiple: false,
  error: false,
  disabled: false,
  open: false,
  width: 320,
  size: InputSize.medium,
  value: {
    id: '2',
    label: '2nd Option',
    selected: false,
  },
  margin: '0',
  name:'',
  useChips: false,
};

const multipleComboOptions = [
  {
    id: 'multiple-1',
    label: '1st Option',
    selected: true,
  },
  {
    id: 'multiple-2',
    label: '2nd Option',
    selected: true,
  },
  {
    id: 'multiple-3',
    label: '3rd Option',
    selected: false,
  },
  {
    id: 'multiple-4',
    label: '4th Option',
    selected: false,
  },
  {
    id: 'multiple-5',
    label: '5th Option',
    selected: false,
  },
];
export const MultipleCombo: ComponentStory<typeof TebComboBox> = (
  args: TebComboBoxProps,
) => {
  return (
    <TebCard height={'400'}>
      <div style={{ backgroundColor: '#fff' }}>
        <TebComboBox {...args} margin={'10px 0 30px 0'} />
        <TebComboBox {...args} margin={'0 0 30px 0'} />
        <TebComboBox {...args} margin={'0 0 30px 0'} />
        <TebComboBox {...args} margin={'0 0 30px 0'} />
        <TebComboBox {...args} margin={'0 0 30px 0'} />
        <TebComboBox {...args} margin={'0 0 30px 0'} />
        <TebComboBox {...args} margin={'0 0 30px 0'} />
        <TebComboBox {...args} margin={'0 0 30px 0'} />

      </div>
    </TebCard>
  );
};

MultipleCombo.args = {
  id: 'teb-storybook-combobox',
  tabIndex: 1,
  placeholder: 'Label',
  assistiveText: 'Helper',
  width: 320,
  error: false,
  disabled: false,
  open: false,
  options: multipleComboOptions,
  multiple: true,
  value: multipleComboOptions[0],
  size: InputSize.medium,
  name:'',
  margin:'',
  useChips: false,
}; 

