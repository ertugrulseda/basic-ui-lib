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

export const BasicTebRichHeader: ComponentStory<typeof TebRichHeader> = (
  args: TebRichHeaderProps,
) => <TebRichHeader {...args} />;

BasicTebRichHeader.args = {
  primaryTitle: 'App Name',
  secondaryTitle: 'Additional Text',
  infoLabel: 'Kullanıcı Adı',
  variant: HeaderVariant.default,
  primaryIcon: 'user',
  secondaryIcon: 'logout',
  onPrimaryAction: () => alert('primaryAction'),
  onSecondaryAction: () => alert('secondaryAction'),
};

export const CustomTebRichHeader: ComponentStory<typeof TebRichHeader> = (
  args: TebRichHeaderProps,
) => <TebRichHeader {...args} />;

CustomTebRichHeader.args = {
  primaryTitle: 'App Name',
  secondaryTitle: (
    <TebComboBox
      id="teb-rich-header-storybook-combobox"
      tabIndex={0}
      open={false}
      width={168}
      size={InputSize.small}
      value={{
        id: 'teb-combo-opt-header-slot',
        selected: true,
        label: 'Additional Text',
      }}
      options={[
        {
          id: 'teb-combo-opt-header-slot',
          selected: true,
          label: 'Additional Text',
        },
      ]}
    />
  ),
  centerSlot: (
    <TebInput
      id="teb-rich-header-storybook-search-input"
      value=""
      tabIndex={0}
      placeholder="Arama"
      width={590}
      icon="search"
      type={InputType.button}
      size={InputSize.medium}
    />
  ),
  infoLabel: (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}>
      Kullanıcı Adı
      <span>{`0555 555 55 55`}</span>
    </div>
  ),
  variant: HeaderVariant.shadowed,
  primaryIcon: 'user',
  secondaryIcon: 'logout',
  onPrimaryAction: () => alert('primaryAction'),
  onSecondaryAction: () => alert('secondaryAction'),
}; 

