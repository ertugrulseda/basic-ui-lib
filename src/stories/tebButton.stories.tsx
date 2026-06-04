import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';
import { TebButton } from '../components';
import { ButtonVariant, ButtonType, InputSize } from '../utils';

export default {
  title: 'Components/TebButton',
  component: TebButton,
  argTypes: {
    onClick: { action: 'clicked' },
    variant: {
      options: Object.values(ButtonVariant),
      control: { type: 'select' },
    },
    size: {
      options: Object.values(InputSize),
      control: { type: 'select' },
    },
    type: {
      options: Object.values(ButtonType),
      control: { type: 'select' },
    },
    disabled: { control: 'boolean' },
    destructive: { control: 'boolean' },
    loading: { control: 'boolean' },
    iconName: { control: 'text' },
    children: { control: 'text' },
    style: { table: { disable: true } },
  },
} as ComponentMeta<typeof TebButton>;

export const Primary: ComponentStory<typeof TebButton> = (args: any) => (
  <TebButton {...args} />
);
Primary.args = {
  children: 'Primary Button',
  variant: ButtonVariant.primary,
  size: InputSize.medium,
  type: ButtonType.button,
  disabled: false,
  destructive: false,
  loading: false,
};

export const Secondary: ComponentStory<typeof TebButton> = (args: any) => (
  <TebButton {...args} />
);
Secondary.args = {
  children: 'Secondary Button',
  variant: ButtonVariant.secondary,
  size: InputSize.medium,
  type: ButtonType.button,
  disabled: false,
  destructive: false,
  loading: false,
};

export const TextVariant: ComponentStory<typeof TebButton> = (args: any) => (
  <TebButton {...args} />
);
TextVariant.args = {
  children: 'Text Button',
  variant: ButtonVariant.text,
  size: InputSize.medium,
  type: ButtonType.button,
  disabled: false,
};

export const Destructive: ComponentStory<typeof TebButton> = (args: any) => (
  <TebButton {...args} />
);
Destructive.args = {
  children: 'Delete',
  variant: ButtonVariant.primary,
  size: InputSize.medium,
  type: ButtonType.button,
  destructive: true,
  disabled: false,
};

export const Loading: ComponentStory<typeof TebButton> = (args: any) => (
  <TebButton {...args} />
);
Loading.args = {
  children: 'Saving...',
  variant: ButtonVariant.primary,
  size: InputSize.medium,
  type: ButtonType.button,
  loading: true,
  disabled: false,
};

export const Disabled: ComponentStory<typeof TebButton> = (args: any) => (
  <TebButton {...args} />
);
Disabled.args = {
  children: 'Disabled',
  variant: ButtonVariant.primary,
  size: InputSize.medium,
  type: ButtonType.button,
  disabled: true,
};

export const WithIcon: ComponentStory<typeof TebButton> = (args: any) => (
  <TebButton {...args} />
);
WithIcon.args = {
  children: 'Edit',
  variant: ButtonVariant.primary,
  size: InputSize.medium,
  type: ButtonType.button,
  iconName: 'edit',
  disabled: false,
};
