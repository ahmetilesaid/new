/* Mesaj formu penceresi

   Site üzerinden mesaj göndermek için açılan pencere. İletişim sayfasındaki
   "Site üzerinden mesaj gönderin" düğmesi ve diğer sayfalarda sağ alttaki
   "Mesaj gönder" düğmesi bu pencereyi açar; ziyaretçi bulunduğu sayfadan ayrılmaz.
   Menüdeki "İletişim" bağlantısı normal şekilde iletişim sayfasına gider.
   WhatsApp ve Instagram düğmeleri iletisim.html içinde düz bağlantı olarak durur.

   Form mesajları Web3Forms aracılığıyla e-posta olarak gelir. ANAHTAR, web3forms.com'da
   alınan erişim anahtarıdır; gizli değildir, sayfanın kaynağında görünmesi sorun olmaz. */
(function () {
  "use strict";

  var ANAHTAR = "59fa63f3-5783-404a-ab1f-3fd49d06d3dd";
  var ADRES = "https://api.web3forms.com/submit";
  var TELEFON = "0501 145 14 04";
  var WHATSAPP = "https://wa.me/905011451404?text=" + encodeURIComponent("Merhaba, görüşmeler hakkında bilgi almak istiyorum.");
  var YERLER = ["İstanbul", "Bursa", "Online"];
  var sayac = 0;

  function formOlustur() {
    var on = "mf" + (++sayac);
    var form = document.createElement("form");
    form.className = "mesaj-formu";
    form.noValidate = true;
    form.innerHTML =
      '<div class="alan">' +
        '<label for="' + on + '-ad">Adınız soyadınız</label>' +
        '<input id="' + on + '-ad" name="ad" autocomplete="name" required>' +
        '<p class="alan-hata" id="' + on + '-ad-hata" hidden></p>' +
      '</div>' +
      '<div class="alan">' +
        '<label for="' + on + '-tel">Telefon numaranız</label>' +
        '<input id="' + on + '-tel" name="telefon" type="tel" inputmode="tel" autocomplete="tel" placeholder="05xx xxx xx xx" required>' +
        '<p class="alan-hata" id="' + on + '-tel-hata" hidden></p>' +
      '</div>' +
      '<fieldset class="alan secenekler">' +
        '<legend>Görüşme yeri <span class="istege-bagli">(isteğe bağlı)</span></legend>' +
        '<div class="secenek-listesi">' +
          YERLER.map(function (y) {
            return '<label class="secenek"><input type="radio" name="yer" value="' + y + '"><span>' + y + '</span></label>';
          }).join("") +
        '</div>' +
      '</fieldset>' +
      '<div class="alan">' +
        '<label for="' + on + '-mesaj">Mesajınız <span class="istege-bagli">(isteğe bağlı)</span></label>' +
        '<textarea id="' + on + '-mesaj" name="mesaj" rows="3" maxlength="1500" aria-describedby="' + on + '-ipucu"></textarea>' +
        '<p class="ipucu" id="' + on + '-ipucu">Ayrıntıları yazmanıza gerek yok, ön görüşmede konuşabiliriz.</p>' +
      '</div>' +
      '<div class="alan">' +
        '<label class="onay"><input type="checkbox" name="onay" id="' + on + '-onay" required>' +
        '<span>Mesajımda paylaştığım bilgilerin başvuruma dönüş yapılması amacıyla işlenmesine ve bu amaçla yurt dışındaki hizmet sağlayıcılara aktarılmasına açık rıza veriyorum.</span></label>' +
        '<p class="alan-hata" id="' + on + '-onay-hata" hidden></p>' +
        '<p class="ipucu onay-notu">Bilgilerinizin nasıl işlendiğini <a href="aydinlatma-metni.html" target="_blank" rel="noopener">Aydınlatma Metni</a>\'nde bulabilirsiniz.</p>' +
      '</div>' +
      '<input type="checkbox" name="botcheck" class="tuzak" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<button type="submit" class="btn primary">Mesajı gönder</button>' +
      '<p class="form-durum" role="status" aria-live="polite"></p>';
    form.addEventListener("submit", gonder);
    // Ziyaretçi hatalı alanı düzeltmeye başlayınca uyarı kalkar.
    ["input", "change"].forEach(function (olay) {
      form.addEventListener(olay, function (e) {
        if (e.target.getAttribute("aria-invalid") === "true") isaretle(e.target, "");
      });
    });
    return form;
  }

  function isaretle(input, metin) {
    var p = input.closest(".alan").querySelector(".alan-hata");
    p.textContent = metin;
    p.hidden = !metin;
    if (metin) {
      input.setAttribute("aria-invalid", "true");
      input.setAttribute("aria-describedby", p.id);
    } else {
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
    }
  }

  function denetle(form) {
    var ad = form.elements.ad, tel = form.elements.telefon, onay = form.elements.onay;
    var rakam = tel.value.replace(/\D/g, "").length;
    isaretle(ad, ad.value.trim().length >= 2 ? "" : "Adınızı yazın.");
    isaretle(tel, rakam >= 10 && rakam <= 13 ? "" : "Size dönebilmem için telefon numaranızı yazın.");
    isaretle(onay, onay.checked ? "" : "Göndermek için bu kutuyu işaretleyin.");
    var ilk = form.querySelector('[aria-invalid="true"]');
    if (ilk) ilk.focus();
    return !ilk;
  }

  function basarili(form) {
    var kutu = document.createElement("div");
    kutu.className = "form-tamam";
    kutu.setAttribute("role", "status");
    kutu.tabIndex = -1;
    kutu.innerHTML = '<p class="tamam-baslik">Mesajınız bana ulaştı.</p>' +
      '<p>En kısa sürede verdiğiniz telefon numarasından size dönüş yapacağım.</p>';
    form.replaceWith(kutu);
    kutu.focus();
  }

  function gonder(e) {
    e.preventDefault();
    var form = e.currentTarget;
    var durum = form.querySelector(".form-durum");
    var dugme = form.querySelector('button[type="submit"]');
    durum.textContent = "";
    if (!denetle(form)) return;
    if (form.elements.botcheck.checked) return;

    if (!ANAHTAR) {
      durum.textContent = "Form henüz bağlanmadı. Şimdilik " + TELEFON + " numarasından ulaşabilirsiniz.";
      return;
    }

    var ad = form.elements.ad.value.trim();
    var yer = form.querySelector('input[name="yer"]:checked');
    var veri = {
      access_key: ANAHTAR,
      subject: "Web sitesinden yeni mesaj: " + ad,
      from_name: "Psikolog Ahmet Said Yarımay web sitesi",
      "Ad Soyad": ad,
      "Telefon": form.elements.telefon.value.trim(),
      "Görüşme yeri": yer ? yer.value : "Belirtilmedi",
      "Mesaj": form.elements.mesaj.value.trim() || "(Mesaj yazılmadı)",
      "Gönderildiği sayfa": location.pathname,
      botcheck: false
    };

    dugme.disabled = true;
    dugme.textContent = "Gönderiliyor…";
    fetch(ADRES, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(veri)
    })
      .then(function (yanit) {
        return yanit.json().catch(function () { return {}; }).then(function (sonuc) {
          if (!yanit.ok || !sonuc.success) throw new Error(sonuc.message || "gönderilemedi");
        });
      })
      .then(function () {
        basarili(form);
        // Ziyaretçi sayacına yalnızca "mesaj gönderildi" bilgisi gider, formdaki bilgiler gitmez.
        if (window.umami && typeof window.umami.track === "function") window.umami.track("Mesaj gönderildi");
      })
      .catch(function () {
        durum.textContent = "Mesajınız gönderilemedi. Biraz sonra tekrar deneyin ya da " + TELEFON + " numarasından arayın.";
        dugme.disabled = false;
        dugme.textContent = "Mesajı gönder";
      });
  }

  function pencereKur() {
    var pencere = document.createElement("dialog");
    pencere.className = "mesaj-pencere";
    pencere.setAttribute("aria-labelledby", "mesaj-pencere-baslik");
    pencere.innerHTML = '<div class="pencere-ic">' +
      '<div class="pencere-ust"><h2 id="mesaj-pencere-baslik">Mesaj gönderin</h2>' +
      '<button type="button" class="kapat" aria-label="Kapat">×</button></div>' +
      '<p class="form-giris">Formu doldurun, mesajınız doğrudan bana ulaşsın. En kısa sürede size dönüş yaparım.</p>' +
      '</div>';
    pencere.firstChild.appendChild(formOlustur());
    pencere.querySelector(".kapat").addEventListener("click", function () { pencere.close(); });
    pencere.addEventListener("click", function (e) { if (e.target === pencere) pencere.close(); });
    document.body.appendChild(pencere);

    return function ac() {
      if (pencere.open) return;
      pencere.showModal();
      var ilk = pencere.querySelector("input");
      if (ilk) ilk.focus();
    };
  }

  if (typeof HTMLDialogElement !== "function") return;   // çok eski tarayıcı: pencere yok
  var ac = pencereKur();

  // İletişim sayfasındaki "Site üzerinden mesaj gönderin" düğmesi
  var sayfaDugmeleri = document.querySelectorAll("[data-mesaj-ac]");
  sayfaDugmeleri.forEach(function (d) {
    var bolum = d.closest("[data-mesaj-bolumu]");
    if (bolum) bolum.hidden = false;   // JavaScript yoksa bu bölüm gizli kalır
    d.addEventListener("click", ac);
  });

  // Diğer sayfalarda hızlı iletişim: bilgisayarda içeriğin sağ kenarında "Mesaj gönderin"
  // düğmesi, telefonda ekranın altında WhatsApp ve "Mesaj gönderin" şeridi.
  if (!sayfaDugmeleri.length) {
    var ikon = function (ic) {
      return '<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" ' +
        'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + ic + '</svg>';
    };
    var serit = document.createElement("div");
    serit.className = "hizli-iletisim";
    serit.innerHTML = '<div class="wrap hizli-ic">' +
      '<a class="hizli-dugme wa" data-umami-event="WhatsApp" href="' + WHATSAPP + '" target="_blank" rel="noopener" aria-label="WhatsApp\'tan yazın">' +
        ikon('<path d="M12 3.5a8.5 8.5 0 0 0-7.37 12.74L3.5 20.5l4.37-1.12A8.5 8.5 0 1 0 12 3.5z"/>' +
          '<path d="M9.2 8.6c.2-.4.5-.4.7-.4h.5c.2 0 .4.1.5.4l.6 1.5c.1.2 0 .4-.1.6l-.4.5c-.1.1-.1.3 0 .5.6 1 1.4 1.8 2.4 2.3.2.1.4.1.5 0l.5-.6c.2-.2.4-.2.6-.1l1.4.7c.2.1.3.3.3.5 0 .5-.2 1.1-.7 1.4-.5.3-1.2.4-2 .1-1.9-.7-3.5-2.2-4.4-4-.5-1-.4-2.4 0-3.4z"/>') +
        '<span>WhatsApp</span></a>' +
      '<button type="button" class="hizli-dugme mesaj" data-umami-event="Mesaj penceresi açıldı" aria-haspopup="dialog">' +
        ikon('<path d="M4 5h16v11H9l-5 4z"/>') + '<span>Mesaj gönderin</span></button>' +
      '</div>';
    serit.querySelector(".mesaj").addEventListener("click", ac);
    document.body.appendChild(serit);
    document.body.classList.add("hizli-var");
  }
})();
