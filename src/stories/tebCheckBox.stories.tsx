import React from 'react';
import { type ComponentMeta, type ComponentStory } from '@storybook/react';
import { TebCheckBox } from '../components';
import { useArgs } from '@storybook/client-api';
import { TebCheckBoxProps } from  '../utils/props'

export default {
  title: 'Components/TebCheckBox',
  component: TebCheckBox,
  argTypes: {
    id: { control: 'text' },
    checked: { control: 'boolean' },
    error: { control: 'boolean' },
    indeterminate: { control: 'boolean' },
    disabled: { control: 'boolean' },
    onChange: { action: 'onChange' },
    name: {control:'text'}
  },
} as ComponentMeta<typeof TebCheckBox>;

export const BasicTebCheckBox: ComponentStory<typeof TebCheckBox> = (
  args: TebCheckBoxProps,
) => {
  const [_, updateArgs] = useArgs();

  return <TebCheckBox
    {...args}
    onChange={() => {
      updateArgs({ ...args, checked: !args.checked });
    }} />;
};
BasicTebCheckBox.args = {
  id: '',
  tabIndex: -1,
  label: 'Checkbox',
  checked: false,
  disabled: false,
  indeterminate: false,
  error: false,
  margin: '0',
  name:''
}; 