# Mürekkep — Zen Browser teması

Zen Browser için sade, koyu bir arayüz teması: düz mürekkep zemin, tek turuncu vurgu, ince çizgiler, gölge yok.

Zen Browser **1.24** sürümünde yazıldı, **1.25** sürümünde denendi. Zen'in iç yapısı sürümden sürüme değiştiği için başka sürümlerde bazı kurallar tutmayabilir.

## Neler değişiyor

- **Renk:** Çalışma alanı renk geçişi yerine düz koyu zemin (`#141413`), tek vurgu rengi (`#e0704a`).
- **Sekmeler:** 30px satır yüksekliği; seçili sekme hafif açık zemin ve ince çerçeveyle belirgin.
- **Kenar çubuğu düzeni:** Üstte "Yeni sekme" ve açık sekmeler, altta çalışma alanı adı ve hemen altında klasörler / sabitlenmiş sekmeler. Hepsi tek listede olduğu için klasörler açılıp liste uzayınca üst üste binmez, liste tek parça kayar.
- **Çalışma alanı adı:** Yanında turuncu nokta.
- **Adres çubuğu:** Kenar çubuğunda değil, üstteki araç çubuğunda. Yazmaya başlayınca ortada, turuncu ince çerçeveyle açılır.
- **İçerik çerçevesi:** Sayfa çevresindeki boşluk 4px, köşeler 6px, gölge yok.
- **Sayfa içi:** İnce kaydırma çubuğu, turuncu seçim rengi, koyu `about:` sayfaları.

## Dosyalar

| Dosya | Ne yapar |
|---|---|
| `chrome/userChrome.css` | Tarayıcı arayüzü (sekmeler, kenar çubuğu, adres çubuğu, menüler) |
| `chrome/userContent.css` | Sayfa içi dokunuşlar (kaydırma çubuğu, seçim rengi, `about:` sayfaları) |
| `user.js` | Zen ayarları (vurgu rengi, boşluk, köşe, adres çubuğu konumu) |

## Kurulum

1. Zen'de `about:support` sayfasını aç, **Profil klasörü** satırındaki **Klasörü aç** düğmesine tıkla.
   - Windows: `%APPDATA%\zen\Profiles\<profil>`
   - Linux: `~/.zen/<profil>` (paket türüne göre `~/.var/app/...` altında da olabilir)
2. Bu repodaki `chrome` klasörünü ve `user.js` dosyasını profil klasörüne kopyala. Profilde zaten bir `chrome` klasörü varsa içindekilerle birleştir.
3. Zen'i tamamen kapatıp yeniden aç.

`user.js`, `userChrome.css` dosyasının yüklenmesi için gereken `toolkit.legacyUserProfileCustomizations.stylesheets` ayarını da açar.

## Geri alma

Profil klasöründen `chrome/userChrome.css`, `chrome/userContent.css` ve `user.js` dosyalarını sil, Zen'i yeniden başlat.

## Bilinmesi gerekenler

- `user.js` her açılışta yeniden uygulanır. Vurgu rengi, boşluk, köşe ve adres çubuğu konumunu Zen ayarlarından değiştirirsen bir sonraki açılışta geri döner; değiştirmek için `user.js` dosyasını düzenle.
- Çalışma alanına renk geçişi seçsen de zemin düz koyu kalır.
- Kenar çubuğu düzeni Zen'in kendi yerleşimini zorlar; çalışma alanı adını klasörlerin üstüne bağlamak için CSS anchor positioning kullanır (Zen 1.25 / Gecko 161'de var). Sekmeleri gruplar arasında sürüklerken bırakma yeri kayabilir.

## Renkler

| Ad | Değer | Kullanım |
|---|---|---|
| Zemin | `#141413` | Pencere ve kenar çubuğu |
| Yüzey | `#1f1e1c` | Seçili sekme, paneller |
| Üzerine gelme | `#262522` | Hover |
| Metin | `#ecebe6` | Ana metin |
| Soluk metin | `#8f8d86` | Seçili olmayan sekmeler |
| Çizgi | `#2e2d2a` | İnce ayırıcılar |
| Vurgu | `#e0704a` | Tek vurgu rengi |

Renkleri değiştirmek için `chrome/userChrome.css` başındaki `--m-*` değişkenlerini ve `user.js` içindeki `zen.theme.accent-color` değerini düzenle.

## Lisans

[MIT](LICENSE)
