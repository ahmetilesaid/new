/* İletişim penceresi ve mesaj formu

   Menüdeki "İletişim" bağlantısı, ana sayfadaki "İletişim" düğmesi ve sağ alttaki
   "Mesaj gönder" düğmesi aynı pencereyi açar; ziyaretçi bulunduğu sayfadan ayrılmaz.
   Pencerenin üstünde WhatsApp, telefon ve Instagram seçenekleri, altında mesaj formu
   durur. İletişim sayfasının kendisinde (iletisim.html) aynı içerik sayfanın içinde
   gösterilir; JavaScript kapalıysa menü bağlantısı yine o sayfaya gider.

   İletişim bilgileri aşağıda tek yerde. Numara değişirse burayı ve iletisim.html'deki
   <noscript> satırını güncelle.

   Form mesajları Web3Forms aracılığıyla e-posta olarak gelir. ANAHTAR, web3forms.com'da
   alınan erişim anahtarıdır; gizli değildir, sayfanın kaynağında görünmesi sorun olmaz. */
(function () {
  "use strict";

  var ANAHTAR = "59fa63f3-5783-404a-ab1f-3fd49d06d3dd";
  var ADRES = "https://api.web3forms.com/submit";
  var TELEFON = "0501 145 14 04";
  var TELEFON_ULUSLARARASI = "905011451404";   // WhatsApp ve arama için, başında + ve 0 olmadan
  var INSTAGRAM = "psk.ahmetsaid";
  var WHATSAPP_METNI = "Merhaba, görüşmeler hakkında bilgi almak istiyorum.";
  var YERLER = ["İstanbul", "Bursa", "Online"];
  var sayac = 0;

  var IKON = {
    whatsapp: '<path d="M12 3.5a8.5 8.5 0 0 0-7.37 12.74L3.5 20.5l4.37-1.12A8.5 8.5 0 1 0 12 3.5z"/>' +
      '<path d="M9.2 8.6c.2-.4.5-.4.7-.4h.5c.2 0 .4.1.5.4l.6 1.5c.1.2 0 .4-.1.6l-.4.5c-.1.1-.1.3 0 .5.6 1 1.4 1.8 2.4 2.3.2.1.4.1.5 0l.5-.6c.2-.2.4-.2.6-.1l1.4.7c.2.1.3.3.3.5 0 .5-.2 1.1-.7 1.4-.5.3-1.2.4-2 .1-1.9-.7-3.5-2.2-4.4-4-.5-1-.4-2.4 0-3.4z"/>',
    telefon: '<path d="M21 16.4v2.9a1.9 1.9 0 0 1-2.1 1.9 18.8 18.8 0 0 1-8.2-2.9 18.5 18.5 0 0 1-5.7-5.7A18.8 18.8 0 0 1 2.1 4.4 1.9 1.9 0 0 1 4 2.3h2.9a1.9 1.9 0 0 1 1.9 1.6c.1.9.4 1.8.7 2.7a1.9 1.9 0 0 1-.4 2L7.8 9.8a15.2 15.2 0 0 0 5.7 5.7l1.2-1.2a1.9 1.9 0 0 1 2-.4c.9.3 1.8.6 2.7.7a1.9 1.9 0 0 1 1.6 1.8z"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.3 6.7h.01"/>'
  };

  function svg(ad) {
    return '<svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + IKON[ad] + '</svg>';
  }

  function hizliOlustur() {
    var kutu = document.createElement("div");
    kutu.className = "hizli";
    kutu.innerHTML =
      '<a class="hizli-sec birincil" href="https://wa.me/' + TELEFON_ULUSLARARASI + '?text=' + encodeURIComponent(WHATSAPP_METNI) +
        '" target="_blank" rel="noopener" aria-label="WhatsApp\'tan yazın">' +
        svg("whatsapp") + '<span class="hs-ad">WhatsApp</span><span class="hs-alt">Yazın</span></a>' +
      '<a class="hizli-sec" href="tel:+' + TELEFON_ULUSLARARASI + '" aria-label="Arayın: ' + TELEFON + '">' +
        svg("telefon") + '<span class="hs-ad">Telefon</span><span class="hs-alt">' + TELEFON + '</span></a>' +
      '<a class="hizli-sec" href="https://ig.me/m/' + INSTAGRAM + '" target="_blank" rel="noopener" aria-label="Instagram\'dan yazın">' +
        svg("instagram") + '<span class="hs-ad">Instagram</span><span class="hs-alt">Yazın</span></a>';
    return kutu;
  }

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
        '<span>Bilgilerimin yalnızca başvuruma dönüş yapılması için kullanılmasını kabul ediyorum.</span></label>' +
        '<p class="alan-hata" id="' + on + '-onay-hata" hidden></p>' +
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
      .then(function () { basarili(form); })
      .catch(function () {
        durum.textContent = "Mesajınız gönderilemedi. Biraz sonra tekrar deneyin ya da " + TELEFON + " numarasından arayın.";
        dugme.disabled = false;
        dugme.textContent = "Mesajı gönder";
      });
  }

  function ayrac() {
    var p = document.createElement("p");
    p.className = "ayrac";
    p.textContent = "ya da mesaj bırakın, ben sizi arayayım";
    return p;
  }

  function pencereKur() {
    var pencere = document.createElement("dialog");
    pencere.className = "mesaj-pencere";
    pencere.setAttribute("aria-labelledby", "iletisim-pencere-baslik");
    pencere.innerHTML = '<div class="pencere-ic">' +
      '<div class="pencere-ust"><h2 id="iletisim-pencere-baslik" tabindex="-1">İletişim</h2>' +
      '<button type="button" class="kapat" aria-label="Kapat">×</button></div>' +
      '<p class="form-giris">Randevu ve görüşmeler hakkında bilgi almak için size en uygun yolu seçin.</p>' +
      '</div>';
    var ic = pencere.firstChild;
    ic.appendChild(hizliOlustur());
    ic.appendChild(ayrac());
    ic.appendChild(formOlustur());

    function ac() {
      if (pencere.open) return;
      pencere.showModal();
      // Başlığa odaklan: telefonda klavye kendiliğinden açılıp seçenekleri örtmesin.
      pencere.querySelector("h2").focus();
    }

    pencere.querySelector(".kapat").addEventListener("click", function () { pencere.close(); });
    pencere.addEventListener("click", function (e) { if (e.target === pencere) pencere.close(); });

    var dugme = document.createElement("button");
    dugme.type = "button";
    dugme.className = "mesaj-dugme";
    dugme.setAttribute("aria-haspopup", "dialog");
    dugme.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18">' +
      '<path d="M4 5h16v11H9l-5 4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>' +
      '<span>Mesaj gönder</span>';
    dugme.addEventListener("click", ac);

    // Menüdeki ve sayfadaki "İletişim" bağlantıları sayfayı değiştirmek yerine pencereyi açar.
    // Ctrl/Cmd ile tıklama (yeni sekmede açma) olduğu gibi çalışmaya devam eder.
    document.querySelectorAll('a[href="iletisim.html"]').forEach(function (a) {
      a.setAttribute("aria-haspopup", "dialog");
    });
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest('a[href="iletisim.html"]');
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      ac();
    });

    document.body.appendChild(dugme);
    document.body.appendChild(pencere);
  }

  var formYeri = document.querySelector("[data-mesaj-formu]");
  if (formYeri) {
    // İletişim sayfası: seçenekler ve form sayfanın içinde
    var hizliYeri = document.querySelector("[data-hizli-iletisim]");
    if (hizliYeri) hizliYeri.appendChild(hizliOlustur());
    formYeri.appendChild(formOlustur());
  } else if (typeof HTMLDialogElement === "function") {
    pencereKur();
  }
})();
