# TebAutoComplete

## Açıklama
MUI Autocomplete bileşeni üzerine inşa edilmiş, özelleştirilmiş tema ve yardımcı metin desteğine sahip otomatik tamamlama giriş alanıdır. Generic tip parametresiyle herhangi bir veri tipini destekler.

## Props

| Prop | Tip | Zorunlu | Varsayılan | Açıklama |
|------|-----|---------|-----------|----------|
|  |  | Hayır | — | Input'un HTML id değeri. |
|  |  | Hayır | — | Gizli input'un form name değeri. |
|  |  | Evet | — | Listede gösterilecek seçenekler dizisi. |
|  |  | Hayır | — | Kontrollü seçili değer. |
|  |  | Evet | — | Devre dışı durumu. |
|  |  | Evet | — | Hata durumu; border ve label kırmızıya döner. |
|  |  | Hayır |  | Floating label metni. |
|  |  | Hayır |  | Placeholder metni. |
|  |  | Hayır |  | Input altında gösterilecek yardım metni. |
|  |  | Hayır |  | Yardım metni yanındaki ikon adı (tebicons). |
|  |  | Evet | — | Seçenek bulunamadığında gösterilecek metin. |
|  |  | Hayır |  | 'default' veya 'light' (beyaz tema). |
|  |  | Hayır |  | Input genişliği. |
|  |  | Hayır |  | Dış boşluk. |
|  |  | Hayır |  | Dropdown açıldığında z-index değeri. |
|  |  | Hayır | — | Tab sırası. |
|  |  | Hayır | — | Kontrollü input metin değeri. |
|  |  | Evet | — | 'small', 'medium' veya 'large'. |
|  |  | Hayır | — | Seçenekten etiket metnini döndüren fonksiyon. |
|  |  | Hayır | — | Eşitlik karşılaştırması için fonksiyon. |
|  |  | Hayır | — | Seçim değiştiğinde tetiklenir. |
|  |  | Hayır | — | Input metni değiştiğinde tetiklenir. |

## Kullanım

\
## Notlar
-  kullanıldığında tüm renkler beyaza döner; koyu arka plan üzerinde kullanım için uygundur.
- Input içindeki değer hem MUI Autocomplete state'inde hem de hidden input'ta tutulur; form submit'lerinde değer kaybolmaz.
- Dropdown popup z-index varsayılan olarak 10002'dir; modal içinde kullanımda  prop'u artırılmalıdır.
- MUI ThemeProvider ile özel tema uygulanır; font olarak Rubik kullanılır.
