# basic-ui-lib Component Kataloğu

> Bu dosya hem geliştiriciler hem de AI asistanları (Claude vb.) için referanstır.
> Ekran yazarken **yalnızca burada listelenen componentler** kullanılmalıdır.
> Prop bilgileri `src/utils/props.ts` ve `src/utils/types.ts` kaynak koduyla birebir eşleşir.
> Kütüphaneye yeni component/prop eklendiğinde bu dosya da güncellenmelidir.

## Genel kurallar

- Tüm componentler, enum'lar ve tipler paketin kökünden import edilir:
  ```tsx
  import { TebButton, TebInput, InputSize, ButtonVariant, ButtonType } from 'basic-ui-lib';
  ```
- `@mui/material`, `antd` vb. başka UI kütüphanesi **doğrudan kullanılmaz**. basic-ui-lib MUI'yi kendi içinde kullanır, ama uygulama kodu MUI'yi import etmemelidir.
- İkonlar `tebicons` paketinden gelir. Bir prop'ta ikon **string** olarak isteniyorsa (`iconName`, `icon`, `primaryIcon`, `helperIcon`) bu değer tebicons ikon adıdır (ör. `'edit'`, `'close'`, `'delete'`, `'check'`, `'circle-info'`). Bir prop'ta ikon **element** olarak isteniyorsa (`TebIconButton.icon`) `<Icon name="..." />` verilir:
  ```tsx
  import { Icon } from 'tebicons';
  ```
- Componentlerin çoğu **kontrollü (controlled)** çalışır: `value`/`checked`/`open` state'i ekranda tutulur, değişiklikler callback ile geri yazılır.
- `width`/`margin` prop'ları `number` (px) veya `string` (`'100%'`, `'8px 0'`) alabilir.
- Servis çağrıları, formatlama ve iş kuralları bu kütüphanede **değildir**. Bunlar için `nextutils` kullanılır.

## Hangi ihtiyaç için hangi component?

| İhtiyaç | Component |
|---|---|
| Buton | `TebButton` |
| Sadece ikonlu buton | `TebIconButton` |
| Metin, sayı, e-posta, şifre, telefon girişi | `TebInput` |
| Sabit listeden seçim (tekli/çoklu) | `TebComboBox` |
| Aranabilir/filtrelenebilir seçim | `TebAutoComplete` |
| Tarih seçimi | `TebDatePicker` |
| Onay kutusu | `TebCheckBox` |
| Tekli seçenek (radio) | `TebRadioButton` |
| Etiket/filtre çipi | `TebChip` |
| Tablo / liste / grid | `TebDataGridEnterprise` |
| Hiyerarşik ağaç | `TebTreeView` |
| Bölüm/kart kapsayıcı | `TebCard` |
| Sayfa yerleşimi (responsive grid) | `TebLayoutGrid` |
| Uygulama üst başlığı | `TebRichHeader` |
| Yan panel / çekmece | `TebDrawer` (+ `TebMenuHandler`) |
| Bilgi, hata, onay dialogu | `TebNotificationDialog` |

## Ortak enum ve tipler

```ts
enum InputSize      { small = 'small', medium = 'medium', large = 'large' }
enum ButtonVariant  { primary = 'primary', secondary = 'secondary', text = 'text' }
enum ButtonType     { button = 'button', submit = 'submit', reset = 'reset' }
enum InputType      { button, submit, reset, text, number, tel, email, password, textarea } // değerler adıyla aynı string
enum CardVariant    { regular = 'regular', table = 'table', customer = 'customer', accordion = 'accordion' }
enum HeaderVariant  { default = 'default', shadowed = 'shadowed', filled = 'filled' }
enum DrawerPosition { left = 'left', right = 'right', top = 'top', bottom = 'bottom' }
enum NotificationType { INFO = 'info', ERROR = 'error', PROMPT = 'prompt', SUCCESS = 'success', WARNING = 'warning', TERMINATE = 'terminate' }
enum AutoCompleteVariant { default = 'default', light = 'light' }

type ChipVariant = 'default' | 'selected';
type TebComboBoxOption = { id: string; label: string; selected: boolean };
type keytype = { shiftKey: boolean; key: string };
type ResponsiveValue<T> = { xs?: T; sm?: T; md?: T; lg?: T; xl?: T; xxl?: T };
interface TreeNode { id: string; name: string | ReactNode; parentId?: string; children?: TreeNode[] }
```

AG Grid tipleri de (`ColDef`, `GridApi`, `GridReadyEvent`, `ICellRendererParams`, `IServerSideDatasource` vb.) `basic-ui-lib` üzerinden re-export edilir. `ag-grid-community` doğrudan import edilmez.

---

## Form elemanları

### TebButton

| Prop | Tip | Varsayılan | Açıklama |
|---|---|---|---|
| `variant` | `ButtonVariant` | `primary` | `primary`, `secondary`, `text` |
| `size` | `InputSize` | `medium` | |
| `type` | `ButtonType` | `button` | Form submit için `submit` |
| `onClick` | `(e) => void \| Promise<void>` | | **Promise dönerse buton otomatik olarak loading durumuna geçer** |
| `loading` | `boolean` | | Dışarıdan loading kontrolü |
| `disabled` | `boolean` | | |
| `destructive` | `boolean` | | Silme gibi tehlikeli aksiyonlar için kırmızı stil |
| `iconName` | `string` | | tebicons ikon adı |
| `children` | `string \| JSX.Element` | | Buton metni |
| `form`, `id`, `tabIndex`, `style` | | | |
| `shouldPropagate` / `shouldPrevent` | `boolean` | `true` / `true` | Click event'inde `stopPropagation` / `preventDefault` uygular |

```tsx
<TebButton variant={ButtonVariant.primary} size={InputSize.medium} type={ButtonType.button}
  onClick={async () => { await kaydet(); }}>
  Kaydet
</TebButton>
<TebButton variant={ButtonVariant.text} destructive size={InputSize.medium} type={ButtonType.button} onClick={sil}>
  Sil
</TebButton>
```

> Form submit için `type={ButtonType.submit}` kullanılır. `shouldPrevent` varsayılan olarak `true` olduğu için submit'in çalışması gerekiyorsa `shouldPrevent={false}` verilmelidir.

### TebIconButton

| Prop | Tip | Varsayılan | Açıklama |
|---|---|---|---|
| `icon` | `ReactElement` | **zorunlu** | `<Icon name="edit" width={20} height={20} />` |
| `onClick` | `(e) => void` | | |
| `disabled` | `boolean` | | |
| `id`, `tabIndex`, `style` | | `''`, `-1` | |
| `shouldPropagate` / `shouldPrevent` | `boolean` | `true` / `true` | |

```tsx
<TebIconButton icon={<Icon name="delete" width={20} height={20} />} onClick={() => sil(row.id)} />
```

### TebInput

`ref` destekler (`HTMLInputElement`).

| Prop | Tip | Varsayılan | Açıklama |
|---|---|---|---|
| `id` | `string` | **zorunlu** | |
| `value` | `string \| number` | **zorunlu** | Kontrollü değer |
| `tabIndex` | `number` | **zorunlu** | |
| `type` | `InputType` | `text` | `tel` ise otomatik telefon maskesi ve ülke bayrağı gösterilir |
| `size` | `InputSize` | `medium` | |
| `onInputChange` | `(e: ChangeEvent<HTMLInputElement>) => void` | | Yeni değer `e.target.value` içindedir (tel'de maskelenmiş hâli) |
| `onInputBlur` | `(e) => void` | | |
| `onKeydown` | `({ shiftKey, key }) => void` | | Enter ile arama gibi durumlar için |
| `placeholder` | `string` | | Floating label olarak görünür |
| `mandatory` | `boolean` | `false` | Placeholder sonuna `*` ekler |
| `assistiveText` | `string` | | Alt yardım/hata metni |
| `error` | `boolean` | `false` | |
| `validation` | `RegExp` | | Değer uymazsa hata stili gösterilir |
| `maxlength` | `number` | | |
| `country` | `'TR' \| 'US'` | `'TR'` | Telefon maskesi için |
| `icon` | `string` | `''` | Sağdaki tebicons ikonu. Tıklanınca `onIconClick` çalışır |
| `onIconClick` | `(e) => void` | | |
| `suffix` | `ReactElement` | | |
| `readonly`, `disabled`, `editable` | `boolean` | | |
| `width`, `margin` | `string \| number` | `'100%'`, `0` | |
| `name` | `string` | | |

```tsx
const [ad, setAd] = useState('');
<TebInput id="musteri-ad" tabIndex={1} type={InputType.text} size={InputSize.medium}
  value={ad} placeholder="Ad Soyad" mandatory
  error={!ad} assistiveText={!ad ? 'Zorunlu alan' : ''}
  onInputChange={(e) => setAd(e.target.value)} />

<TebInput id="telefon" tabIndex={2} type={InputType.tel} size={InputSize.medium}
  value={tel} placeholder="Telefon" country="TR"
  onInputChange={(e) => setTel(e.target.value)} />
```

### TebComboBox

Sabit listeden tekli veya çoklu seçim yapar. `ref` destekler.

| Prop | Tip | Varsayılan | Açıklama |
|---|---|---|---|
| `id` | `string` | **zorunlu** | |
| `tabIndex` | `number` | **zorunlu** | |
| `options` | `TebComboBoxOption[]` | **zorunlu** | `{ id, label, selected }`. Seçili olanlar `selected: true` |
| `size` | `InputSize` | `medium` | |
| `open` | `boolean` | `false` | Liste başlangıçta açık mı |
| `value` | `TebComboBoxOption` | | Tekli seçimde seçili değer |
| `multiple` | `boolean` | | Çoklu seçim |
| `useChips` | `boolean` | `false` | Çoklu seçimde seçilenleri çip olarak gösterir |
| `onInputChange` | `(v: TebComboBoxOption \| TebComboBoxOption[]) => void` | | Tekli seçimde seçilen option, çoklu seçimde seçili option dizisi döner |
| `onClear` | `() => void` | | Tekli seçimde temizle |
| `onOpen` / `onClose` | `(visible: boolean) => void` | | |
| `onInputBlur` | `(e) => void` | | |
| `placeholder`, `assistiveText`, `error`, `disabled` | | | |
| `width`, `margin` | | `'100%'`, `0` | |

```tsx
const sehirler: TebComboBoxOption[] = [
  { id: '34', label: 'İstanbul', selected: false },
  { id: '06', label: 'Ankara', selected: false },
];
<TebComboBox id="sehir" tabIndex={3} size={InputSize.medium} open={false}
  options={sehirler} placeholder="Şehir"
  onInputChange={(v) => setSehir(v as TebComboBoxOption)} />
```

### TebAutoComplete

Yazdıkça filtrelenen, aranabilir seçim. Option tipi generic'tir.

| Prop | Tip | Varsayılan | Açıklama |
|---|---|---|---|
| `options` | `T[]` | **zorunlu** | |
| `size` | `InputSize` | **zorunlu** | |
| `disabled` | `boolean` | **zorunlu** | |
| `error` | `boolean` | **zorunlu** | |
| `noOptionsText` | `ReactNode` | **zorunlu** | Sonuç yoksa gösterilecek metin |
| `value` | `T \| null` | | |
| `inputValue` | `string` | | Kontrollü arama metni |
| `getOptionLabel` | `(o: T) => string` | | Nesne option'larda zorunlu sayılmalıdır |
| `isOptionEqualToValue` | `(o: T, v: T) => boolean` | | |
| `onChange` | `(e, value: T \| null, reason, details?) => void` | | |
| `onInputChange` | `(e, text: string, reason) => void` | | Sunucu taraflı arama için burada nextutils servisi çağrılır |
| `label`, `placeholder`, `helperText` | `string` | `''` | |
| `helperIcon` | `string` | `'circle-info'` | |
| `variant` | `AutoCompleteVariant` | `default` | `light` |
| `width`, `margin`, `zIndex` | | `'100%'`, `0`, `10002` | |
| `id`, `name`, `tabIndex` | | | |

```tsx
type Musteri = { id: string; unvan: string };
<TebAutoComplete<Musteri>
  label="Müşteri" size={InputSize.medium} disabled={false} error={false}
  noOptionsText="Kayıt bulunamadı" options={musteriler} value={secili}
  getOptionLabel={(m) => m.unvan} isOptionEqualToValue={(a, b) => a.id === b.id}
  onChange={(_, v) => setSecili(v)}
  onInputChange={(_, text) => musteriAra(text) /* nextutils servisi */} />
```

### TebDatePicker

Türkçe takvim kullanır, tarihi `gg.aa.yyyy` formatında gösterir.

| Prop | Tip | Varsayılan | Açıklama |
|---|---|---|---|
| `value` | `Date \| null` | **zorunlu** | |
| `label` | `string` | **zorunlu** | |
| `onChange` | `(date: Date \| null) => void` | **zorunlu** | |
| `size` | `InputSize` | **`small`** | Diğer inputlarla hizalamak için `medium` verilmesi gerekebilir |
| `minDate` / `maxDate` | `Date` | | |
| `disablePast` / `disableFuture` | `boolean` | `false` | |
| `shouldDisableDate` | `(d: Date) => boolean` | | Ör. hafta sonlarını kapatmak için |
| `disableHighlightToday` | `boolean` | `false` | |
| `clearable` | `boolean` | `true` | |
| `open` | `boolean` | `false` | |
| `onOpen` / `onClose` / `onError` | | | |
| `disabled`, `readOnly`, `error`, `assistiveText` | | | |
| `width`, `margin`, `tabIndex` | | `'100%'`, `0` | |

```tsx
<TebDatePicker label="Başlangıç Tarihi" value={baslangic} onChange={setBaslangic}
  size={InputSize.medium} disableFuture />
```

### TebCheckBox

| Prop | Tip | Varsayılan |
|---|---|---|
| `checked` | `boolean` | `false` |
| `indeterminate` | `boolean` | `false` |
| `onChange` | `(e: ChangeEvent<HTMLInputElement>) => void` | |
| `label` | `string` | |
| `disabled`, `error` | `boolean` | `false` |
| `id`, `name`, `tabIndex`, `margin` | | |

```tsx
<TebCheckBox label="Sözleşmeyi okudum" checked={onay} onChange={() => setOnay(!onay)} />
```

### TebRadioButton

Tek başına bir seçenektir. Grup mantığını (hangisinin seçili olduğunu) ekran yönetir. `onChange` yalnızca seçilmemiş bir radio seçildiğinde `true` ile çağrılır.

| Prop | Tip | Varsayılan |
|---|---|---|
| `id` | `string` | **zorunlu** |
| `label` | `string` | **zorunlu** |
| `checked` | `boolean` | `false` |
| `onChange` | `(value: boolean) => void` | |
| `name`, `tabIndex`, `style` | | |
| `error`, `disabled`, `readonly` | `boolean` | `false` |

```tsx
{['Bireysel', 'Kurumsal'].map((tip) => (
  <TebRadioButton key={tip} id={`tip-${tip}`} name="musteriTipi" label={tip}
    checked={musteriTipi === tip} onChange={() => setMusteriTipi(tip)} />
))}
```

### TebChip

| Prop | Tip | Varsayılan | Açıklama |
|---|---|---|---|
| `label` | `string` | **zorunlu** | |
| `variant` | `'default' \| 'selected'` | `'default'` | |
| `size` | `'small' \| 'medium'` | `'medium'` | |
| `onClick` | `() => void` | | Verilirse çip tıklanabilir olur (Enter/Space destekler) |
| `onDelete` | `() => void` | | Verilirse silme ikonu çıkar |
| `editable` | `boolean` | | Çift tıklayınca düzenlenebilir |
| `labelValidationRule` | `RegExp` | | |
| `id`, `tabIndex` | | | |

```tsx
<TebChip label="Aktif" variant={filtre === 'aktif' ? 'selected' : 'default'} onClick={() => setFiltre('aktif')} />
```

---

## Veri gösterimi

### TebDataGridEnterprise

AG Grid Enterprise'ı sarmalar. `AgGridReactProps` prop'larının **tamamını** kabul eder (`rowData`, `columnDefs`, `pagination`, `rowSelection`, `onGridReady`, `serverSideDatasource` vb.). `ref` olarak `AgGridReact` verir: `ref.current.api`.

| Prop | Tip | Varsayılan | Açıklama |
|---|---|---|---|
| `style` | `CSSProperties` | `{ height: 400, width: '100%' }` | Grid'i saran div'in stili. Yükseklik verilmezse 400px olur |
| `className` | `string` | `'ag-theme-quartz'` | `'ag-theme-material'`, `'ag-theme-alpine'` |
| `gridOptions` | `GridOptions` | | `theme: 'legacy'` otomatik eklenir |
| diğer tüm AG Grid prop'ları | | | |

```tsx
import { TebDataGridEnterprise, ColDef } from 'basic-ui-lib';

const columnDefs: ColDef<Musteri>[] = [
  { field: 'id', headerName: 'No', width: 100 },
  { field: 'unvan', headerName: 'Ünvan', flex: 1, filter: true },
  { field: 'sehir', headerName: 'Şehir' },
];

<TebDataGridEnterprise
  style={{ height: 500, width: '100%' }}
  rowData={musteriler}          // nextutils servisinden gelen veri
  columnDefs={columnDefs}
  pagination paginationPageSize={20}
  rowSelection="single"
  onRowDoubleClicked={(e) => detayAc(e.data)} />
```

> Satır içi butonlar için `cellRenderer` içinde `TebIconButton` / `TebButton` kullanılmalıdır.

### TebTreeView

| Prop | Tip | Varsayılan | Açıklama |
|---|---|---|---|
| `data` | `TreeNode[]` | **zorunlu** | Sınırsız derinlik |
| `hasCheckbox` | `boolean` | `false` | Satırlarda checkbox gösterir |
| `hasBorder` | `boolean` | `true` | |
| `activeItemId` | `string` | | Seçili görünen düğüm. Üst düğümleri otomatik açılır |
| `loadChildrenDynamically` | `boolean` | `false` | `true` ise `activeItemId` **kullanılamaz** |
| `onLoadChildren` | `(node) => TreeNode[]` | | Dinamik yüklemede alt düğümleri döndürür (senkron) |
| `onTreeItemClicked` | `({ id, name, selected }) => void` | | Her satır tıklamasında |
| `onTreeItemSelected` | `(selected: TreeNode[]) => void` | | Yalnızca checkbox değiştiğinde |
| `tabIndex` | `number` | `0` | |

```tsx
<TebTreeView data={birimler} activeItemId={seciliBirimId}
  onTreeItemClicked={({ id }) => setSeciliBirimId(id)} />
```

---

## Yerleşim ve kapsayıcılar

### TebLayoutGrid

24 kolonlu responsive grid. Dıştaki eleman `container`, içtekiler `child` olarak işaretlenir.

| Prop | Tip | Varsayılan | Açıklama |
|---|---|---|---|
| `container` | `boolean` | `false` | Grid kapsayıcısı |
| `child` | `boolean` | `false` | Grid hücresi |
| `columns` | `number` | `24` | Toplam kolon |
| `span` | `number \| ResponsiveValue<number>` | | Hücrenin kapladığı kolon |
| `sm` / `md` / `lg` | `number` | | Kırılım noktasına göre span |
| `spacing` | `string \| ResponsiveValue<string>` | `'0px'` | Satır ve kolon boşluğu |
| `rowSpacing` / `columnSpacing` | `string \| ResponsiveValue<string>` | `'0px'` | |
| `alignment` | `'start' \| 'center' \| 'end' \| 'stretch'` | `'stretch'` | |
| `justifyContent` | `'start' \| 'center' \| 'end' \| 'space-between' \| 'space-around'` | `'start'` | |
| `wrap` | `'wrap' \| 'wrap-reverse'` | | |
| `order` | `number` | `0` | |
| `children` | `ReactNode` | **zorunlu** | |
| `className`, `style` | | | |

> `span`/`sm`/`md`/`lg` değeri `columns`'tan büyük olursa component **hata fırlatır**.

```tsx
<TebLayoutGrid container columns={24} spacing={{ sm: '12px', md: '16px' }}>
  <TebLayoutGrid child sm={24} md={12} lg={8}><TebInput ... /></TebLayoutGrid>
  <TebLayoutGrid child sm={24} md={12} lg={8}><TebComboBox ... /></TebLayoutGrid>
  <TebLayoutGrid child sm={24} md={12} lg={8}><TebDatePicker ... /></TebLayoutGrid>
</TebLayoutGrid>
```

### TebCard

| Prop | Tip | Varsayılan | Açıklama |
|---|---|---|---|
| `title` | `string` | | |
| `variant` | `CardVariant` | `regular` | `regular`, `table`, `customer`, `accordion` |
| `actions` | `ReactNode` | | Kartın alt kısmındaki butonlar |
| `children` | `ReactNode` | | |
| `width`, `height` | `string \| number` | | |
| `hasDefaultOverflow` | `boolean` | `true` | |
| `disableVerticalScroll` / `disableHorizontalScroll` | `boolean` | `false` | |

```tsx
<TebCard title="Müşteri Bilgileri"
  actions={<TebButton variant={ButtonVariant.primary} size={InputSize.medium} type={ButtonType.button} onClick={kaydet}>Kaydet</TebButton>}>
  {/* form alanları */}
</TebCard>
```

### TebRichHeader

Uygulama üst başlığı. TebLogo otomatik olarak gösterilir.

| Prop | Tip | Açıklama |
|---|---|---|
| `variant` | `HeaderVariant` | **zorunlu**: `default`, `shadowed`, `filled` |
| `primaryTitle` | `ReactNode` | **zorunlu** |
| `secondaryTitle` | `ReactNode` | Ayırıcı çizgiden sonra gösterilir |
| `centerSlot` | `ReactNode` | Orta alan (ör. arama) |
| `infoLabel` | `ReactNode` | **zorunlu**: sağdaki bilgi (ör. kullanıcı adı) |
| `primaryIcon` / `secondaryIcon` | `string` | **zorunlu**: tebicons adları |
| `onPrimaryAction` / `onSecondaryAction` | `(e) => void` | **zorunlu** |

### TebDrawer

| Prop | Tip | Varsayılan | Açıklama |
|---|---|---|---|
| `children` | `ReactNode` | **zorunlu** | |
| `open` | `boolean` | | Kontrollü açık/kapalı |
| `defaultOpen` | `boolean` | `false` | |
| `onToggle` | `(open: boolean) => void` | | |
| `position` | `DrawerPosition` | `left` | |
| `width` / `height` | `string` | `'100%'` | |
| `showHandle` | `boolean` | `true` | Kenardaki açma/kapama tutamacı |
| `handle` | `(toggle: () => void) => ReactNode` | | Özel tutamaç. Genellikle `TebMenuHandler` |
| `dismissable` | `boolean` | `true` | Dışarı tıklayınca kapanır |
| `disablePortal` | `boolean` | `true` | `false` ise `document.body`'ye portal ile render edilir |
| `hasLayoutSpace` | `boolean` | `false` | |
| `id`, `style` | | | |

```tsx
<TebDrawer open={filtreAcik} onToggle={setFiltreAcik} position={DrawerPosition.right} width="320px"
  handle={(toggle) => <TebMenuHandler onClick={toggle} />}>
  {/* filtre formu */}
</TebDrawer>
```

### TebMenuHandler

Drawer için ok ikonlu tutamaç.

| Prop | Tip | Varsayılan | Açıklama |
|---|---|---|---|
| `onClick` | `(toggled: boolean) => void` | **zorunlu** | Tıklamadan **önceki** durumu gönderir |
| `isToggled` | `boolean` | `false` | Başlangıç durumu |

### TebNotificationDialog

| Prop | Tip | Varsayılan | Açıklama |
|---|---|---|---|
| `open` | `boolean` | **`true`** | Varsayılanı `true` olduğu için **her zaman state ile verilmelidir** |
| `type` | `NotificationType` | | İçerik yanında ikon gösterir: info, error, prompt, success, warning, terminate |
| `title` | `string` | | |
| `children` | `string \| JSX.Element` | | Mesaj |
| `primaryActionLabel` / `onPrimaryAction` | | | Sağdaki ana buton |
| `secondaryActionLabel` / `onSecondaryAction` | | | Soldaki ikincil (kırmızı, text) buton |
| `onClose` | `(visible: boolean) => void` | | Kapat ikonuna basılınca |
| `closeable` | `boolean` | `true` | Başlıkta kapat ikonu (yalnızca `title` varsa görünür) |
| `draggable` | `boolean` | | Sürüklenebilir |
| `hideBackdrop` | `boolean` | **`true`** | Arka plan karartması için `false` verilmelidir |
| `width`, `height`, `id` | | | |

```tsx
<TebNotificationDialog open={silOnayAcik} type={NotificationType.PROMPT} title="Kayıt Silme"
  hideBackdrop={false}
  primaryActionLabel="Sil" onPrimaryAction={async () => { await sil(); setSilOnayAcik(false); }}
  secondaryActionLabel="Vazgeç" onSecondaryAction={() => setSilOnayAcik(false)}
  onClose={() => setSilOnayAcik(false)}>
  Seçili kaydı silmek istediğinize emin misiniz?
</TebNotificationDialog>
```

---

## Örnek ekran iskeleti (liste + filtre + dialog)

```tsx
import { useState } from 'react';
import {
  TebCard, TebLayoutGrid, TebInput, TebComboBox, TebDatePicker, TebButton,
  TebDataGridEnterprise, TebNotificationDialog,
  InputSize, InputType, ButtonVariant, ButtonType, CardVariant, NotificationType, ColDef,
} from 'basic-ui-lib';
// Servis çağrıları nextutils üzerinden yapılır (fetch/axios kullanılmaz).

export default function MusteriListesi() {
  const [unvan, setUnvan] = useState('');
  const [tarih, setTarih] = useState<Date | null>(null);
  const [rows, setRows] = useState<Musteri[]>([]);
  const [hata, setHata] = useState<string | null>(null);

  const ara = async () => {
    try {
      // setRows(await <nextutils servis çağrısı>({ unvan, tarih }));
    } catch (e) {
      setHata('Liste alınamadı');
    }
  };

  const columnDefs: ColDef<Musteri>[] = [
    { field: 'id', headerName: 'No', width: 100 },
    { field: 'unvan', headerName: 'Ünvan', flex: 1 },
  ];

  return (
    <>
      <TebCard title="Filtreler"
        actions={<TebButton variant={ButtonVariant.primary} size={InputSize.medium} type={ButtonType.button} onClick={ara}>Ara</TebButton>}>
        <TebLayoutGrid container spacing="16px">
          <TebLayoutGrid child sm={24} md={12}>
            <TebInput id="unvan" tabIndex={1} type={InputType.text} size={InputSize.medium}
              value={unvan} placeholder="Ünvan" onInputChange={(e) => setUnvan(e.target.value)} />
          </TebLayoutGrid>
          <TebLayoutGrid child sm={24} md={12}>
            <TebDatePicker label="Kayıt Tarihi" value={tarih} onChange={setTarih} size={InputSize.medium} />
          </TebLayoutGrid>
        </TebLayoutGrid>
      </TebCard>

      <TebCard title="Müşteriler" variant={CardVariant.table}>
        <TebDataGridEnterprise rowData={rows} columnDefs={columnDefs} pagination paginationPageSize={20} />
      </TebCard>

      <TebNotificationDialog open={!!hata} type={NotificationType.ERROR} title="Hata"
        primaryActionLabel="Tamam" onPrimaryAction={() => setHata(null)} onClose={() => setHata(null)}>
        {hata ?? ''}
      </TebNotificationDialog>
    </>
  );
}
```

## Bilinen eksikler

- `index.d.ts` içinde `TebDrawer`, `TebMenuHandler`, `TebNotificationDialog`, `DrawerPosition`, `NotificationType` ve `AutoCompleteVariant` tanımları yoktur. TypeScript projelerinde bu componentler tip hatası verebilir (`src/utils/props.ts` ve `types.ts` içinde tanımlıdır).
