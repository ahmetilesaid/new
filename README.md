# Psikolog Ahmet Said Yarımay

Kişisel tanıtım sitesi. Sunucu, veritabanı ya da derleme adımı yok; düz HTML ve CSS.

Yayın adresi: https://pskahmetsaidyarimay.com/

| Dosya | İçerik |
|---|---|
| `index.html` | Ana sayfa |
| `hakkimda.html` | Hakkımda |
| `calisma-alanlari.html` | Çalışma alanlarım |
| `gorusmeler.html` | Görüşmeler |
| `iletisim.html` | İletişim |
| `style.css` | Bütün sayfaların stili |
| `mesaj.js` | Mesaj formu penceresi |
| `hakkimda-portre.jpg` | Portre (ana sayfa ve Hakkımda) |
| `simge-32.png`, `simge-192.png`, `apple-touch-icon.png` | Sekme ve ana ekran simgeleri |

## İletişim

- Menüdeki "İletişim" bağlantısı `iletisim.html` sayfasını açar. Sayfada WhatsApp ve Instagram düğmeleri var, doğrudan konuşma ekranını açarlar. WhatsApp numarası ve hazır gelen mesaj bu düğmenin bağlantısında (`wa.me/905011451404?text=...`).
- İletişim sayfasındaki "Site üzerinden mesaj gönderin" düğmesi ve diğer sayfalarda sağ alttaki "Mesaj gönder" düğmesi mesaj formunu bir pencerede açar (`mesaj.js`).
- Form mesajları Web3Forms üzerinden e-postaya gelir. Erişim anahtarı `mesaj.js` dosyasının başındaki `ANAHTAR` satırındadır.

## Terapi Araçları (`meslektas-araclari/`)

Meslektaşlarla bağlantı üzerinden paylaşılan sayfa. Menüde ve `sitemap.xml` içinde yer almaz, arama motorlarına kapalıdır (`noindex`).

- `index.html` ve `giris.js`: ad ve meslek soran giriş formu. Her giriş Google E-Tablo'ya yazılır (`giris.js` içindeki `TABLO` adresi). Tabloya ulaşılamazsa kayıt Web3Forms üzerinden e-postaya gelir. "Ahmet Said Yarımay" ve "Deneme Kaydı" adlarıyla yapılan girişler kaydedilmez (`giris.js` içindeki `sahibi`).
- `araclar.html` ve `araclar.js`: araçlar. Giriş yapılmadıysa forma yönlendirir.
- `yazi/`: yazı tipleri (dışarıdan yüklenmez).

## Güncelleme

Bir dosyayı GitHub'da açıp kalem simgesiyle düzenlemen ve kaydetmen yeterli. Site bir iki dakika içinde yeni hâliyle yayına çıkar.

Kendi alan adını bağlamak için: Settings > Pages > Custom domain. Alan adı bağlanırsa sayfaların başındaki `og:url` ve `og:image` adreslerini de yeni alan adıyla değiştir; bağlantı WhatsApp gibi uygulamalarda paylaşıldığında görünen önizleme bunlardan okunur.
