# Psikolog Ahmet Said Yarımay

Kişisel tanıtım sitesi. Sunucu, veritabanı ya da derleme adımı yok; düz HTML ve CSS.

Yayın adresi: https://ahmetilesaid.github.io/new/

| Dosya | İçerik |
|---|---|
| `index.html` | Ana sayfa |
| `hakkimda.html` | Hakkımda |
| `calisma-alanlari.html` | Çalışma alanlarım |
| `gorusmeler.html` | Görüşmeler |
| `iletisim.html` | İletişim |
| `style.css` | Bütün sayfaların stili |
| `mesaj.js` | İletişim penceresi ve mesaj formu |
| `hakkimda-portre.jpg` | Portre (ana sayfa ve Hakkımda) |
| `favicon-32.png`, `apple-touch-icon.png` | Sekme ve ana ekran simgeleri |

## İletişim penceresi

Menüdeki "İletişim" bağlantısı, ana sayfadaki "İletişim" düğmesi ve sağ alttaki "Mesaj gönder" düğmesi aynı pencereyi açar; ziyaretçi bulunduğu sayfadan ayrılmaz. Pencerede WhatsApp, telefon ve Instagram seçenekleri ile mesaj formu var. `iletisim.html` aynı içeriği sayfa olarak gösterir.

- Telefon, WhatsApp numarası, Instagram adı ve WhatsApp'ta hazır gelen mesaj `mesaj.js` dosyasının başında tek yerde durur.
- Form mesajları Web3Forms üzerinden e-postaya gelir. Erişim anahtarı yine `mesaj.js` dosyasının başındaki `ANAHTAR` satırındadır.

## Güncelleme

Bir dosyayı GitHub'da açıp kalem simgesiyle düzenlemen ve kaydetmen yeterli. Site bir iki dakika içinde yeni hâliyle yayına çıkar.

Kendi alan adını bağlamak için: Settings > Pages > Custom domain. Alan adı bağlanırsa sayfaların başındaki `og:url` ve `og:image` adreslerini de yeni alan adıyla değiştir; bağlantı WhatsApp gibi uygulamalarda paylaşıldığında görünen önizleme bunlardan okunur.
