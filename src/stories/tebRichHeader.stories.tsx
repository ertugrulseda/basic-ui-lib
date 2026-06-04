import { ComponentMeta, ComponentStory } from '@storybook/react';
import { TebComboBox, TebInput, TebRichHeader } from '../components';
import { TebRichHeaderProps } from '../utils/props';
import React from 'react';
import { HeaderVariant, InputSize, InputType } from '../utils';

export default {
  component: TebRichHeader,
  title: 'Components/TebRichHeader',
  argTypes: {
    infoSlot: { table: { disable: true } },
    centerSlot: { table: { disable: true } },
    primarySlot: { table: { disable: true } },
    secondarySlot: { table: { disable: true } },
    onPrimaryAction: { table: { disable: true } },
    onSecondaryAction: { table: { disable: true } },
  },
} as ComponentMeta<typeof TebRichHeader>;

export const CustomTebRichHeader: ComponentStory<typeof TebRichHeader> = (
  args: TebRichHeaderProps,
) => <TebRichHeader {...args} />;

CustomTebRichHeader.args = {
  primaryTitle: 'TEB',
  secondaryTitle: 'Pusula Kosova',
  infoLabel: 'Damla Özer',
  centerSlot: (
    <div style={{ marginLeft: 'auto' }}>
      <TebInput
        id="teb-rich-header-storybook-search-input"
        value=""
        tabIndex={0}
        placeholder="Arama"
        width={224}
        icon="search"
        type={InputType.button}
        size={InputSize.small}
      />
    </div>
  ),
  variant: HeaderVariant.default,
  secondaryIcon: 'logout',
  primaryIcon:'user',
  onSecondaryAction: () => alert('secondaryAction'),
}; 