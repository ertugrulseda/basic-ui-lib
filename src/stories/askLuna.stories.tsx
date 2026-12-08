import React, { useState } from 'react';
import { type ComponentMeta, type ComponentStory } from '@storybook/react';
import { AskLuna, TebDataGridEnterprise, TebInput, TebAutoComplete, TebRichHeader } from '../components';
import { InputSize, InputType, AutoCompleteVariant, HeaderVariant } from '../utils/types';

export default {
  title: 'Components/AskLuna',
  component: AskLuna,
  argTypes: {
    id:          { control: 'text' },
    token:       { control: 'text' },
    environment: { control: 'select', options: ['development', 'test', 'prod'] },
    location:    { control: 'select', options: ['HEADER', 'FOOTER'] },
  },
  parameters: {
    docs: {
      description: {
        component: `
import { AskLuna } from 'tebuidesign';

export default function AskLunaDemo() {
  return (
    <TebRichHeader
      primaryTitle="TEB"
      secondaryTitle="Pusula Türkiye"
      infoLabel="Damla Özer"
      variant={HeaderVariant.filled}
      primaryIcon="user"
      secondaryIcon="logout"
      centerSlot={<div style={{ marginLeft: 'auto' }}><AskLuna id="ask-luna" token="my-token" environment="test" location="HEADER" /></div>}
      onPrimaryAction={() => {}}
      onSecondaryAction={() => {}}
    />
  );
}`,
      },
    },
  },
} as ComponentMeta<typeof AskLuna>;

type DepartmanOption = { label: string; value: string };

const departmanOptions: DepartmanOption[] = [
  { label: 'Yazılım',          value: 'yazilim'   },
  { label: 'Tasarım',          value: 'tasarim'   },
  { label: 'Pazarlama',        value: 'pazarlama' },
  { label: 'Finans',           value: 'finans'    },
  { label: 'İnsan Kaynakları', value: 'ik'        },
];

const columnDefs = [
  { field: 'ad',        headerName: 'Ad Soyad',  flex: 2 },
  { field: 'departman', headerName: 'Departman', flex: 1 },
  { field: 'pozisyon',  headerName: 'Pozisyon',  flex: 2 },
  { field: 'maas',      headerName: 'Maaş (₺)',  flex: 1, valueFormatter: (p: { value: number }) => new Intl.NumberFormat('tr-TR').format(p.value) },
  { field: 'baslangic', headerName: 'Başlangıç', flex: 1 },
];

const rowData = [
  { ad: 'Ahmet Yılmaz',  departman: 'Yazılım',   pozisyon: 'Kıdemli Geliştirici',    maas: 85000, baslangic: '2019-03-15' },
  { ad: 'Ayşe Kara',     departman: 'Tasarım',   pozisyon: 'UX Tasarımcı',           maas: 72000, baslangic: '2020-07-01' },
  { ad: 'Mehmet Demir',  departman: 'Pazarlama', pozisyon: 'Pazarlama Uzmanı',       maas: 65000, baslangic: '2018-11-20' },
  { ad: 'Fatma Çelik',   departman: 'Yazılım',   pozisyon: 'Full Stack Geliştirici', maas: 78000, baslangic: '2021-02-10' },
  { ad: 'Ali Şahin',     departman: 'İK',        pozisyon: 'İK Uzmanı',              maas: 60000, baslangic: '2017-05-08' },
];

export const Default: ComponentStory<typeof AskLuna> = (args: any) => {
  const [inputValue, setInputValue] = useState('');
  const [selectedDepartman, setSelectedDepartman] = useState<DepartmanOption | null>(null);

  const isFooter = args.location === 'FOOTER';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <TebRichHeader
        primaryTitle="TEB"
        secondaryTitle="Pusula Türkiye"
        infoLabel="Damla Özer"
        variant={HeaderVariant.filled}
        primaryIcon="user"
        secondaryIcon="logout"
        centerSlot={!isFooter ? <div style={{marginLeft: 'auto'}}><AskLuna {...args} /></div> : undefined}
        onPrimaryAction={() => {}}
        onSecondaryAction={() => {}}
      />

      {isFooter && <AskLuna {...args} />}

      <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
        <TebInput
          id="askluna-input"
          value={inputValue}
          type={InputType.text}
          width={200}
          tabIndex={0}
          size={InputSize.medium}
          placeholder="Ad Soyad"
          onInputChange={(e) => setInputValue(e.target.value)}
        />
        <TebAutoComplete
          id="askluna-autocomplete"
          options={departmanOptions}
          disabled={false}
          width={200}
          error={false}
          size={InputSize.medium}
          label="Departman"
          placeholder="Departman seçin..."
          noOptionsText="Seçenek bulunamadı"
          value={selectedDepartman}
          variant={AutoCompleteVariant.default}
          getOptionLabel={(option: DepartmanOption) => option.label}
          isOptionEqualToValue={(option: DepartmanOption, val: DepartmanOption) => option.value === val.value}
          onChange={(_e, value) => setSelectedDepartman(value)}
        />
      </div>
      <TebDataGridEnterprise
        className="ag-theme-quartz"
        rowData={rowData}
        columnDefs={columnDefs}
        defaultColDef={{ sortable: true, resizable: true }}
        animateRows
        style={{ height: 300, width: '100%' }}
      />
    </div>
  );
};

Default.args = {
  id:          'ask-luna',
  token:       'my-token',
  environment: 'test',
  location:    'HEADER',
};

Default.parameters = {
  docs: { source: { type: 'code' } },
};
