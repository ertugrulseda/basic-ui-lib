import { ComponentMeta, ComponentStory } from '@storybook/react';
import { TebAutoComplete, TebInput, TebRichHeader } from '../components';
import { TebRichHeaderProps } from '../utils/props';
import React from 'react';
import { AutoCompleteVariant, HeaderVariant, InputSize, InputType } from '../utils';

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

const autoCompleteOptions = [
  { label: 'Pusula Kosova', value: 'kosova' },
  { label: 'Pusula Türkiye', value: 'turkiye' },
  { label: 'Pusula Almanya', value: 'almanya' },
];

export const WithAutoCompleteSecondaryTitle: ComponentStory<typeof TebRichHeader> = (
  args: TebRichHeaderProps,
) => <TebRichHeader {...args} />;

WithAutoCompleteSecondaryTitle.args = {
  primaryTitle: 'TEB',
  secondaryTitle: (
    <TebAutoComplete
      id="teb-rich-header-autocomplete"
      options={autoCompleteOptions}
      value={autoCompleteOptions[0]}
      width={200}
      disabled={false}
      error={false}
      size={InputSize.small}
      variant={AutoCompleteVariant.light}
      noOptionsText="Seçenek bulunamadı"
      getOptionLabel={(option: { label: string; value: string }) => option.label}
      isOptionEqualToValue={(option: { value: string }, value: { value: string }) =>
        option.value === value.value
      }
    />
  ),
  infoLabel: 'Damla Özer',
  variant: HeaderVariant.filled,
  secondaryIcon: 'logout',
  primaryIcon: 'user',
  onSecondaryAction: () => alert('secondaryAction'),
};

WithAutoCompleteSecondaryTitle.storyName = 'With AutoComplete SecondaryTitle';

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