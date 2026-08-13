import React from 'react';
import { type ComponentMeta, type ComponentStory } from '@storybook/react';
import {
  TebButton,
  TebDatePicker,
  TebDrawer,
  TebInput,
} from '../components';
import { TebDrawerProps } from '../utils/props';
import { ButtonType, ButtonVariant, InputSize, InputType, DrawerPosition } from '../utils';
import {TebMenuHandler} from '../components';

export default {
  title: 'Components/TebDrawer',
  component: TebDrawer,
  argTypes: {
    id: { control: 'text' },
    width: { control: 'text' },
    height: { control: 'text' },
    open: { control: 'boolean' },
    showHandle: { control: 'boolean' },
    defaultOpen: { control: 'boolean' },
    hasLayoutSpace: { control: 'boolean' },
    dismissable: { control: 'boolean' },
    handle: { table: { disable: true } },
    onToggle: { table: { disable: true } },
  },
} as ComponentMeta<typeof TebDrawer>;

export const BasicDrawer: ComponentStory<typeof TebDrawer> = (
  args: TebDrawerProps,
) => {
  const [open, setOpen] = React.useState<boolean>(args.open ?? false);

  React.useEffect(() => {
    setOpen(args.open ?? false);
  }, [args.open]);

  return (
    <div>
      <TebDrawer {...args} open={open} onToggle={(val) => setOpen(val)}>
        <h2>Drawer Content</h2>
        <p>This component slides from left to right</p>
        <span>Lorem ipsum dolor sit amet</span>
      </TebDrawer>
    </div>
  );
};

BasicDrawer.args = {
  id: 'teb-drawer-example',
  defaultOpen: false,
  showHandle: true,
  position: DrawerPosition.left,
  width: '250px',
  height: '100%',
  disablePortal: false,
  open: true,
  hasLayoutSpace: false,
  style: {},
  dismissable: false,
  handle: (toggle:any) => <TebMenuHandler onClick={toggle} />
};

export const DrawerWithForm: ComponentStory<typeof TebDrawer> = (
  args: TebDrawerProps,
) => {
  return (
    <div>
      <TebDrawer {...args}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <TebInput
            id={'teb-input-drawer-example-1'}
            value={'This text is read-only'}
            placeholder="Name"
            type={InputType.button}
            tabIndex={0}
            size={InputSize.medium}
          />
          <TebInput
            id={'teb-input-drawer-example-1'}
            value={'This text is read-only'}
            placeholder="Address"
            type={InputType.button}
            tabIndex={0}
            size={InputSize.medium}
          />
          <TebDatePicker
            value={null}
            open={false}
            error={false}
            tabIndex={0}
            assistiveText={''}
            onChange={(date: Date | string | null): void => alert(date)}
            disablePast={false}
            disableHighlightToday={false}
            size={undefined}
            clearable={false}
            label="Birth date"
          />
        </div>
      </TebDrawer>
    </div>
  );
};

DrawerWithForm.args = {
  id: 'teb-drawer-form-example',
  open: false,
  defaultOpen: false,
  showHandle: true,
  position: DrawerPosition.left,
  width: 'fit-content',
  height: '100%',
  disablePortal: false,
  dismissable: false,
  hasLayoutSpace: false,
  style: {},
  handle: (toggle) => (
    <TebButton
      size={InputSize.small}
      variant={ButtonVariant.primary}
      type={ButtonType.button}
      onClick={toggle}>
      Göster
    </TebButton>
  ),
}; 


