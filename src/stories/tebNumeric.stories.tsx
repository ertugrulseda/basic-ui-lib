import React, { useRef } from 'react';
import { type ComponentMeta, type ComponentStory } from '@storybook/react';
import { TebNumeric } from '../components';
import { useArgs } from '@storybook/client-api';
import {
  InputSize,
  NumericVariant,
  NumericType,
  CurrencyType,
} from '../utils/types';
import { TebNumericHandles, TebNumericProps } from '../utils/props';

export default {
  title: 'Components/TebNumeric',
  component: TebNumeric,
  argTypes: {
    id: { control: 'text' },
    tabIndex: { control: 'number' },
    header: { control: 'text' },
    precision: { control: 'number' },
    value: { control: 'number' },
    onLeave: { action: 'onLeave' },
    helperText: { control: 'text' },
    error: { control: 'boolean' },
    disabled: { control: 'boolean' },
    isBackGroundTransparent: { control: 'boolean' },
    hasDot: { control: 'boolean' },
    style: { table: { disable: true } },
    margin: { table: { disable: true } },
    fixedCurrency: { control: 'boolean' },
    defaultCurrency: {
      control: { type: 'select' },
      options: Object.values(CurrencyType),
    },
  },
} as ComponentMeta<typeof TebNumeric>;

export const BasicTebNumeric: ComponentStory<typeof TebNumeric> = (
  args: TebNumericProps,
) => {
  const [_, updateArgs] = useArgs();
  const { onLeave } = args;
  return (
    <TebNumeric
      {...args}
      onLeave={(e: number | undefined) => {
        onLeave?.(e);
        updateArgs({ ...args, value: e });
      }}
    />
  );
};
BasicTebNumeric.args = {
  id: '',
  tabIndex: 0,
  header: 'Tutar',
  numericType: NumericType.PC_TUTAR,
  precision: 0,
  value: 1230.23,
  maxLength: 29,
  helperText: 'Helper Text',
  size: InputSize.medium,
  error: false,
  disabled: false,
  width: 320,
  variant: NumericVariant.default,
  isBackGroundTransparent: false,
  hasDot: false,
  fixedCurrency: false,
  defaultCurrency: CurrencyType.USD,
};

export const TebNumericTransparent: ComponentStory<typeof TebNumeric> = (
  args: TebNumericProps,
) => {
  const [_, updateArgs] = useArgs();
  const { onLeave } = args;
  const ref = useRef<TebNumericHandles>(null);

  return (
    <div style={{ backgroundColor: '#f7f7f7', padding: '16px' }}>
      <TebNumeric
        {...args}
        ref={ref}
        onLeave={(e: number | undefined) => {
          onLeave?.(e);
          updateArgs({ ...args, value: e });
        }}
      />
    </div>
  );
};

TebNumericTransparent.args = {
  id: '',
  tabIndex: 0,
  header: '',
  numericType: NumericType.PC_TUTAR,
  precision: 0,
  value: 1230.23,
  maxLength: 29,
  helperText: '',
  size: InputSize.medium,
  error: false,
  disabled: false,
  width: 320,
  variant: NumericVariant.standart,
  isBackGroundTransparent: true,
  hasDot: false,
  fixedCurrency: false,
  defaultCurrency: CurrencyType.TL,
};

