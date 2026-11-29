// Murekkep temasi icin Zen ayarlari. Her acilista uygulanir.
// Geri almak icin: bu dosyayi sil, Zen'i yeniden baslat.

// userChrome.css / userContent.css yuklensin
user_pref("toolkit.legacyUserProfileCustomizations.stylesheets", true);

// Tek vurgu rengi
user_pref("zen.theme.accent-color", "#e0704a");

// Sayfa cevresindeki bosluk 8px -> 4px, kose yuvarlakligi 6px
user_pref("zen.theme.content-element-separation", 4);
user_pref("zen.theme.border-radius", 6);

// Adres cubugu kenar cubugunda degil, ustteki arac cubugunda
user_pref("zen.view.use-single-toolbar", false);

// Adres cubugunda bulaniklik (acrylic) kapali: daha sade ve hafif
user_pref("zen.theme.acrylic-urlbar", false);
