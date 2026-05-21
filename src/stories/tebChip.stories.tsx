import React from 'react';
import { type ComponentMeta, type ComponentStory } from '@storybook/react';
import { TebChip } from '../components';
import { TebChipProps } from '../utils/props';

export default {
  title: 'Components/TebChip',
  component: TebChip,
  argTypes: {
    id: { control: 'text' },
    tabIndex: { control: 'number' },
    label: { control: 'text' },
    editable: { control: 'boolean' },
    onDelete: { action: 'onDelete' },
    variant: { control: 'radio', options: ['default', 'selected'] },
    size: { control: 'radio', options: ['small', 'medium'] },
    labelValidationRule: { argTypesRegex: /^[a-zA-ZçğıöşüÇĞİÖŞÜ]+$/ }
  }
} as ComponentMeta<typeof TebChip>;

export const BasicTebChip: ComponentStory<typeof TebChip> = (
  args: TebChipProps
) => {

  return <TebChip {...args}  />;
};
BasicTebChip.args = {
  id: 'teb-chip',
  tabIndex: -1,
  label: 'Chip',
  variant: 'selected',
  size: 'small',
  editable: false,
  labelValidationRule: /^[a-zA-ZçğıöşüÇĞİÖŞÜ]+$/,
}; 