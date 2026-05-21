import React, { useRef } from 'react';
import { type ComponentMeta, type ComponentStory } from '@storybook/react';
import { TebInput } from '../components';
import { TebInputProps } from '../utils/props';

import { useArgs } from '@storybook/client-api';
import { InputSize, InputType } from '../utils';
export default {
  title: 'Components/TebInput',
  component: TebInput,
  argTypes: {
    id: { control: 'text' },
    value: { control: 'text' },
    tabIndex: { control: 'number' },
    mandatory: { control: 'boolean' },
    prefix: { table: { disable: true } },
    suffix: { table: { disable: true } },
    icon: { control: 'text' },
    placeholder: { control: 'text' },
    assistiveText: { control: 'text' },
    error: { control: 'boolean' },
    readonly: { control: 'boolean' },
    disabled: { control: 'boolean' },
    name:{control:'text'},
    onInputChange: { action: 'onInputChange' },
    onIconClick: { action: 'onIconClick' },
    onInputBlur: { action: 'onInputBlur' },
  },
  parameters: {
    controls: { exclude: ['validation', 'editable', 'maxlength'] },
  },
} as ComponentMeta<typeof TebInput>;

export const BasicTebInputText: ComponentStory<typeof TebInput> = (
  args: TebInputProps,
) => {
  const [_, updateArgs] = useArgs();
  const { onInputChange } = args;

  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div style={{ backgroundColor: '#fff' }}>
      <TebInput
        {...args}
        ref={inputRef}
        // validation={/^\d{1,3}(\.\d{3}){0,5}(,\d{1,2})?$|^\d{1,17}(,\d{1,2})?$/}
        onInputChange={(e: React.ChangeEvent<HTMLInputElement>) => {
          onInputChange?.(e);
          updateArgs({ ...args, value: e.target.value });
        }}
      />
    </div>
  );
};

BasicTebInputText.args = {
  id: 'teb-input',
  value: '',
  tabIndex: 0,
  type: InputType.text,
  assistiveText: 'Helper',
  placeholder: 'Textfield',
  mandatory: true,
  width: 320,
  error: false,
  readonly: false,
  disabled: false,
  size: InputSize.medium,
  icon: '',
  margin: '0',
  name:''
};

export const BasicTelephoneInput: ComponentStory<typeof TebInput> = (
  args: TebInputProps,
) => {
  const [_, updateArgs] = useArgs();
  const { onInputChange } = args;

  return (
    <div style={{ backgroundColor: '#fff' }}>
      <TebInput
        {...args}
        onInputChange={(e: React.ChangeEvent<HTMLInputElement>) => {
          const updatedValue =
            args.type === 'tel'
              ? e.target.value.replace(/[^\d+]/g, '')
              : e.target.value;
          updateArgs({ ...args, value: updatedValue });
          onInputChange?.(e);
        }}
      />
    </div>
  );
};

BasicTelephoneInput.args = {
  id: 'teb-input-telephone',
  value: '+905555555555',
  tabIndex: 1,
  type: 
InputType.tel
,
  assistiveText: 'Helper',
  placeholder: 'Phone',
  width:320,
  error: false,
  readonly: false,
  disabled: false,
  size: InputSize.medium,
  icon:'',
  mandatory:false,
  country:'TR',
  margin: '0',
  name:''
};

export const BasicInputSearch: ComponentStory<typeof TebInput> = (
  args: TebInputProps,
) => {
  const [_, updateArgs] = useArgs();
  const { onInputChange } = args;

  return (
    <div style={{ backgroundColor: '#fff' }}>
      <TebInput
        {...args}
        onInputChange={(e: React.ChangeEvent<HTMLInputElement>) => {
          onInputChange?.(e);
          updateArgs({ ...args, value: e.target.value });
        }}
      />
    </div>
  );
};

BasicInputSearch.args = {
  id: 'teb-input-search',
  value: '',
  tabIndex: 1,
  type: InputType.text,
  assistiveText: 'Helper',
  placeholder: 'Search',
  mandatory: true,
  icon: 'search',
  width:320,
  error: false,
  readonly: false,
  disabled: false,
  size: InputSize.medium,
  margin: '0',
  name:''
}; 