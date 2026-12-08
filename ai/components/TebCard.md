# TebCard

Başlık, içerik ve aksiyon alanlarından oluşan genel amaçlı kart komponenti.

## Import

```tsx
import TebCard from 'tebuidesign/build/components/TebCard';
import { CardVariant } from 'tebuidesign/build/utils/types';
```

## Props

| Prop | Tip | Zorunlu | Varsayılan | Açıklama |
|------|-----|---------|------------|----------|
| `title` | `string` | Hayır | — | Kartın üst kısmında gösterilen başlık |
| `width` | `string \| number` | Hayır | — | Kartın genişliği (ör. `400`, `'100%'`) |
| `height` | `string \| number` | Hayır | — | Kartın yüksekliği (ör. `300`, `'50vh'`) |
| `variant` | `CardVariant` | Hayır | `CardVariant.regular` | Kartın görsel varyantı |
| `actions` | `React.ReactNode` | Hayır | — | Kartın alt kısmında gösterilen aksiyon alanı (butonlar vb.) |
| `children` | `React.ReactNode` | Hayır | — | Kartın içerik alanı |
| `hasDefaultOverflow` | `boolean` | Hayır | `true` | İçerik taşması için varsayılan overflow davranışını etkinleştirir |
| `disableVerticalScroll` | `boolean` | Hayır | `false` | Dikey kaydırmayı devre dışı bırakır |
| `disableHorizontalScroll` | `boolean` | Hayır | `false` | Yatay kaydırmayı devre dışı bırakır |

## CardVariant

| Değer | Açıklama |
|-------|----------|
| `CardVariant.regular` | Standart kart görünümü |
| `CardVariant.table` | Tablo içeren kartlar için optimize edilmiş görünüm |
| `CardVariant.customer` | Müşteri bilgisi kartları için özel görünüm |
| `CardVariant.accordion` | Accordion içeren kartlar için görünüm |

## Kullanım

### Temel kullanım

```tsx
<TebCard title="Kart Başlığı">
  <p>Kart içeriği buraya gelir.</p>
</TebCard>
```

### Boyut ve varyant ile kullanım

```tsx
<TebCard
  title="Tablo Kartı"
  width="100%"
  height={400}
  variant={CardVariant.table}
>
  {/* tablo içeriği */}
</TebCard>
```

### Aksiyon alanı ile kullanım

```tsx
import TebButton from 'tebuidesign/build/components/TebButton';

<TebCard
  title="Onay Kartı"
  width={500}
  actions={
    <>
      <TebButton label="İptal" />
      <TebButton label="Kaydet" />
    </>
  }
>
  <p>Kaydetmek istediğinize emin misiniz?</p>
</TebCard>
```

### Scroll kontrolü

```tsx
<TebCard
  title="Sabit İçerik"
  height={300}
  disableVerticalScroll={true}
  disableHorizontalScroll={true}
>
  <p>Bu kartta scroll çalışmaz.</p>
</TebCard>
```
