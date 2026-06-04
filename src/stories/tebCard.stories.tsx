import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';
import { TebCard } from '../components';
import { CardVariant } from '../utils/types';

export default {
  title: 'Components/TebCard',
  component: TebCard,
  argTypes: {
    variant: {
      options: Object.values(CardVariant),
      control: { type: 'select' },
    },
    hasDefaultOverflow: { control: 'boolean' },
    disableVerticalScroll: { control: 'boolean' },
    disableHorizontalScroll: { control: 'boolean' },
    width: { control: { type: 'number' } },
    height: { control: { type: 'number' } },
    title: { control: 'text' },
    children: { table: { disable: true } },
    actions: { table: { disable: true } },
  },
} as ComponentMeta<typeof TebCard>;

export const Default: ComponentStory<typeof TebCard> = (args: any) => (
  <TebCard {...args}>
    <p>Card içeriği buraya gelir.</p>
  </TebCard>
);
Default.args = {
  title: 'Başlık',
  variant: CardVariant.regular,
  width: 400,
  height: 200,
  hasDefaultOverflow: true,
  disableVerticalScroll: false,
  disableHorizontalScroll: false,
};

export const WithActions: ComponentStory<typeof TebCard> = (args: any) => (
  <TebCard
    {...args}
    actions={
      <button onClick={() => alert('action clicked')}>Kaydet</button>
    }>
    <p>Actions slot'u olan card.</p>
  </TebCard>
);
WithActions.args = {
  title: 'Actions ile Card',
  variant: CardVariant.regular,
  width: 400,
  height: 250,
};

export const NoTitle: ComponentStory<typeof TebCard> = (args: any) => (
  <TebCard {...args}>
    <p>Başlıksız card.</p>
  </TebCard>
);
NoTitle.args = {
  variant: CardVariant.regular,
  width: 400,
  height: 150,
};
