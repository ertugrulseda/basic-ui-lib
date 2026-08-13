import React from 'react';
import { type ComponentMeta, type ComponentStory } from '@storybook/react';

import { TebNotificationDialog } from '../components';
import { TebNotificationDialogProps } from '../utils/props';


export default {
  title: 'Components/TebNotificationDialog',
  component: TebNotificationDialog,
  argTypes: {
    id: { control: 'text' },
    title: { control: 'text' },
    closeable: { control: 'boolean' },
    draggable: { control: 'boolean' },
    hideBackdrop: { control: 'boolean' },
    onClose: { table: { disable: true } },
    children: { table: { disable: true } },
    onPrimaryAction: { table: { disable: true } },
    onSecondaryAction: { table: { disable: true } },
    open: { control: 'boolean' },
  },
} as ComponentMeta<typeof TebNotificationDialog>;

export const BasicNotificationDialog: ComponentStory<
  typeof TebNotificationDialog
> = (args: TebNotificationDialogProps) => {
  return (
    <TebNotificationDialog {...args}>
      <span>Lorem ipsum dolor sit amet</span>
    </TebNotificationDialog>
  );
};

BasicNotificationDialog.args = {
  id: 'basic-notification-dialog',
  title: 'Basic Notification Dialog',
  open: true,
  width: 360,
  height: 200,
  closeable: true,
  draggable: true,
  hideBackdrop: false,
  primaryActionLabel: 'Tamam',
  secondaryActionLabel: 'Vazgeç',
}; 