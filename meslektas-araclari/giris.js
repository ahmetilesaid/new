/* Terapi Araçları giriş formu

   Ad ve meslek, TABLO adresindeki Google E-Tablo'ya satır olarak yazılır. Tabloya
   ulaşılamazsa ya da TABLO boşsa bilgiler Web3Forms üzerinden e-posta olarak gelir.
   Form her ziyarette açılır. Ad ve meslek, sonraki girişte dolu gelsin diye ziyaretçinin
   kendi tarayıcısında tutulur. Sayfa sahibinin kendi adıyla yaptığı girişler kaydedilmez. */
(function () {
  "use strict";

  var ANAHTAR = "59fa63f3-5783-404a-ab1f-3fd49d06d3dd";
  var ADRES = "https://api.web3forms.com/submit";
  var TABLO = "https://script.google.com/macros/s/AKfycbzjmCUtSpBPDHY0Mi52qGs3gxfoUGmn6a5khGuDQmCNJdg_XjNUoLUojcUnVW10MzO1/exec";   // Google Apps Komut Dosyası web uygulaması adresi (…/exec)
  var ISARET = "meslektas-giris";      // bu sekmede giriş yapıldı
  var BILGI = "meslektas-bilgi";       // sonraki girişte formu doldurmak için
  var HEDEF = "araclar.html";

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
    var ilk = form.querySelector('[aria-invalid="true"]');
    if (ilk) ilk.focus();
    return !ilk;
  }

  function sonucuOku(yanit) {
    return yanit.json().catch(function () { return {}; }).then(function (sonuc) {
      if (!yanit.ok || !sonuc.success) throw new Error("kaydedilemedi");
    });
  }

  // "Ahmet Said Yarımay", "ahmet yarimay" gibi yazımlar sayfa sahibinin girişidir, sayılmaz.
  // "Deneme Kaydı" adı da sınama girişleri için ayrıldı.
  function sahibi(ad) {
    var sade = ad.toLocaleLowerCase("tr-TR").replace(/ı/g, "i").replace(/\s+/g, " ").trim();
    return sade === "deneme kaydi" || /^(psk\.? |psikolog )?ahmet( sai[dt])? yarimay$/.test(sade);
  }

  function tabloyaYaz(ad, meslek) {
    if (!TABLO) return Promise.reject(new Error("tablo bağlı değil"));
    var iptal = new AbortController();
    var sure = setTimeout(function () { iptal.abort(); }, 15000);
    // text/plain: Apps Komut Dosyası ön denetim (preflight) isteğini yanıtlamaz.
    return fetch(TABLO, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ ad: ad, meslek: meslek }),
      signal: iptal.signal
    }).then(sonucuOku).finally(function () { clearTimeout(sure); });
  }

  function epostaGonder(ad, meslek) {
    return fetch(ADRES, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        access_key: ANAHTAR,
        subject: "Terapi Araçları girişi: " + ad + " (" + meslek + ")",
        from_name: "Terapi Araçları sayfası",
        "Ad Soyad": ad,
        "Meslek": meslek,
        "Giriş zamanı": new Date().toLocaleString("tr-TR"),
        botcheck: false
      })
    }).then(sonucuOku);
  }

  try {
    var eski = JSON.parse(localStorage.getItem(BILGI)) || {};
    var hazir = Array.prototype.some.call(alan.meslek.options, function (o) { return o.value === eski.meslek; });
    alan.ad.value = eski.ad || "";
    if (eski.meslek) {
      alan.meslek.value = hazir ? eski.meslek : "Diğer";
      if (!hazir) { alan.diger.value = eski.meslek; digerAlan.hidden = false; }
    }
  } catch (e) {}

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
    var sayilir = !sahibi(ad);
    (sayilir ? tabloyaYaz(ad, meslek).catch(function () { return epostaGonder(ad, meslek); }) : Promise.resolve())
      .then(function () {
        try {
          sessionStorage.setItem(ISARET, "1");
          localStorage.setItem(BILGI, JSON.stringify({ ad: ad, meslek: meslek }));
          localStorage.removeItem(ISARET);
        } catch (e) {}
        dugme.disabled = false;
        dugme.textContent = "Araçlara geç";
        // Ziyaretçi sayacına yalnızca "giriş yapıldı" bilgisi gider, ad ve meslek gitmez.
        try { if (sayilir && window.umami) window.umami.track("Terapi Araçları girişi"); } catch (e) {}
        setTimeout(function () { location.href = HEDEF; }, 250);
      })
      .catch(function () {
        durum.textContent = "Giriş şu an yapılamadı. Biraz sonra tekrar deneyin ya da pskahmetsaid@gmail.com adresine yazın.";
        dugme.disabled = false;
        dugme.textContent = "Araçlara geç";
      });
  });
})();
