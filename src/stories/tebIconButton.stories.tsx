import React from 'react';
import { type ComponentMeta, type ComponentStory } from '@storybook/react';
import { TebIconButton } from '../components';
import { Icon } from 'tebicons'

export default {
  title: 'Components/TebIconButton',
  component: TebIconButton,
  argTypes: {
    id: { control: 'text' },
    tabIndex: { control: 'number' },
    disabled: { control: 'boolean' },
    shouldPropagate: { control: 'boolean' },
    shouldPrevent: { control: 'boolean' },
    style: { table: { disable: true } },
    component: { table: { disable: true } },
    icon: {
      options: [
        'Close',
        'Clear',
        'Edit',
        'Delete',
        'Success',
        'TriangleExclamation',
        'CircleExclamation',
      ],
      mapping: {
        Close: <Icon name="close" />,
        Clear: <Icon name="close" />,
        Edit: <Icon name="edit" />,
        Delete: <Icon name="delete" />,
        Success: <Icon name="check" />,
      },
    },
  },
  parameters: {
    docs: {
      description: {
        component: `
        import { TebIconButton } from 'tebuidesign';
    import { Icon } from 'tebicons';

    export default function TebIconButtonDemo() {
      return (<TebIconButton icon={<Icon name='edit' width={20} height={20} />} />)
    }`
      },
    },
  },
} as ComponentMeta<typeof TebIconButton>;

export const BasicIconButton: ComponentStory<typeof TebIconButton> = (args: any) => <TebIconButton {...args} />;

BasicIconButton.args = {
  id: 'icon-button',
  tabIndex: -1,
 icon: <Icon name="edit" width={14} height={14} />,
  disabled: false,
  shouldPropagate: false,
  shouldPrevent: false,
}; 