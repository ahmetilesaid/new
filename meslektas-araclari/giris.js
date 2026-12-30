/* Terapi Araçları giriş formu

   Ad ve meslek, iletişim formuyla aynı Web3Forms anahtarı üzerinden e-posta olarak gelir.
   Gönderim başarılı olunca tarayıcıya yalnızca "giriş yapıldı" işareti konur (ad ve meslek
   saklanmaz) ve araçlar sayfası açılır. */
(function () {
  "use strict";

  var ANAHTAR = "59fa63f3-5783-404a-ab1f-3fd49d06d3dd";
  var ADRES = "https://api.web3forms.com/submit";
  var ISARET = "meslektas-giris";
  var HEDEF = "araclar.html";

  try { if (localStorage.getItem(ISARET)) { location.replace(HEDEF); return; } } catch (e) {}

  var form = document.getElementById("giris");
  var alan = form.elements;
  var digerAlan = document.getElementById("diger-alan");
  var durum = form.querySelector(".form-durum");
  var dugme = form.querySelector('button[type="submit"]');

  function isaretle(input, metin) {
    var p = input.closest(".alan").querySelector(".alan-hata");
    p.textContent = metin;
    p.hidden = !metin;
    if (metin) { input.setAttribute("aria-invalid", "true"); input.setAttribute("aria-describedby", p.id); }
    else { input.removeAttribute("aria-invalid"); input.removeAttribute("aria-describedby"); }
  }

  function denetle() {
    var diger = alan.meslek.value === "Diğer";
    isaretle(alan.ad, alan.ad.value.trim().length >= 2 ? "" : "Adınızı yazın.");
    isaretle(alan.meslek, alan.meslek.value ? "" : "Mesleğinizi seçin.");
    isaretle(alan.diger, !diger || alan.diger.value.trim().length >= 2 ? "" : "Mesleğinizi yazın.");
    isaretle(alan.okudum, alan.okudum.checked ? "" : "Devam etmek için bu kutuyu işaretleyin.");
    isaretle(alan.riza, alan.riza.checked ? "" : "Formu göndermek için bu kutu gerekli. İstemiyorsanız e-posta ile yazabilirsiniz.");
    var ilk = form.querySelector('[aria-invalid="true"]');
    if (ilk) ilk.focus();
    return !ilk;
  }

  alan.meslek.addEventListener("change", function () { digerAlan.hidden = alan.meslek.value !== "Diğer"; });
  ["input", "change"].forEach(function (olay) {
    form.addEventListener(olay, function (e) { if (e.target.getAttribute("aria-invalid") === "true") isaretle(e.target, ""); });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    durum.textContent = "";
    if (!denetle() || alan.botcheck.checked) return;
    var ad = alan.ad.value.trim();
    var meslek = alan.meslek.value === "Diğer" ? alan.diger.value.trim() : alan.meslek.value;
    dugme.disabled = true;
    dugme.textContent = "Açılıyor…";
    fetch(ADRES, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        access_key: ANAHTAR,
        subject: "Terapi Araçları girişi: " + ad + " (" + meslek + ")",
        from_name: "Terapi Araçları sayfası",
        "Ad Soyad": ad,
        "Meslek": meslek,
        "Giriş zamanı": new Date().toLocaleString("tr-TR"),
        "Aydınlatma metni": "Okudum kutusu işaretlendi",
        "Yurt dışına aktarım": "Açık rıza verildi",
        botcheck: false
      })
    })
      .then(function (yanit) {
        return yanit.json().catch(function () { return {}; }).then(function (sonuc) {
          if (!yanit.ok || !sonuc.success) throw new Error(sonuc.message || "gönderilemedi");
        });
      })
      .then(function () {
        try { localStorage.setItem(ISARET, "1"); } catch (e) {}
        // Ziyaretçi sayacına yalnızca "giriş yapıldı" bilgisi gider, ad ve meslek gitmez.
        try { if (window.umami) window.umami.track("Terapi Araçları girişi"); } catch (e) {}
        setTimeout(function () { location.href = HEDEF; }, 250);
      })
      .catch(function () {
        durum.textContent = "Giriş şu an yapılamadı. Biraz sonra tekrar deneyin ya da pskahmetsaid@gmail.com adresine yazın.";
        dugme.disabled = false;
        dugme.textContent = "Araçlara geç";
      });
  });
})();
