/* Piksel Mikser – çerez bildirimi ve Pimi asistanı.
   Bu dosya hiçbir kişisel veri toplamaz ve hiçbir yere veri göndermez.
   Tarayıcıda yalnızca "bildirim kapatıldı" tercihi saklanır. */
(function () {
  var kok = document.documentElement.getAttribute('data-kok') || '';
  var MAIL = 'mailto:pikselmikser@gmail.com?subject=Web%20sitesi%20hakk%C4%B1nda';

  function sakla(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function oku(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  /* ---------- Çerez bildirimi ---------- */
  if (!oku('pm-cerez')) {
    var c = document.createElement('div');
    c.className = 'cerez';
    c.setAttribute('role', 'region');
    c.setAttribute('aria-label', 'Çerez bildirimi');
    c.innerHTML =
      '<p><b>Çerez bildirimi.</b> Bu sitede reklam, analiz ya da takip çerezi kullanılmaz. ' +
      'Yalnızca bu bildirimi kapattığınızı hatırlamak için tarayıcınızda küçük bir kayıt tutulur. ' +
      '<a href="' + kok + 'cerez.html">Çerez Politikası</a> · <a href="' + kok + 'kvkk.html">KVKK Aydınlatma Metni</a></p>' +
      '<button type="button">Anladım</button>';
    document.body.appendChild(c);
    c.querySelector('button').onclick = function () { sakla('pm-cerez', '1'); c.remove(); };
  }

  /* ---------- Pimi asistanı (otomatik yanıtlar) ---------- */
  var cevaplar = {
    neler: {
      s: 'Neler yapıyorsunuz?',
      c: 'Küçük işletmeler için web sitesi kuruyoruz: menü, ürün kataloğu, sipariş ve rezervasyon. Siparişler doğrudan işletmenin WhatsApp hattına düşer. Logo, kurumsal kimlik ve sosyal medya tasarımı da yapıyoruz.',
      l: [['Hizmetlere bak', kok + 'index.html#hizmetler']]
    },
    fiyat: {
      s: 'Fiyat nasıl belirleniyor?',
      c: 'Fiyat; sayfa sayısına, ürün adedine ve sipariş, rezervasyon gibi özelliklere göre değişiyor. İşletmenizi kısaca anlatırsanız size özel bir fiyat teklifi hazırlıyoruz. Alan adı ve barındırma ücretleri ayrıca ödenir.',
      l: [['Teklif iste', MAIL]]
    },
    sure: {
      s: 'Ne kadar sürede hazır olur?',
      c: 'İçerikler (logo, ürünler, fotoğraflar) bize ulaştıktan sonra ilk tasarımı genellikle 5 iş günü içinde gösteriyoruz. 2 tur düzeltmeden sonra siteyi kendi alan adınızda yayına alıyoruz.'
    },
    ornek: {
      s: 'Örnek siteleri göster',
      c: 'Pastane, burger, kafe, butik ve fotoğraf stüdyosu için hazırladığımız konsept siteleri gezebilirsiniz. Hepsi çalışıyor; sepete ekleyip sipariş mesajını görebilirsiniz.',
      l: [['Örneklere git', kok + 'index.html#ornekler']]
    },
    gerek: {
      s: 'Benden neler gerekiyor?',
      c: 'Varsa logonuz, ürün veya menü listeniz, fiyatlar, birkaç fotoğraf ve siparişlerin geleceği WhatsApp numarası. Eksik olanlarda yardımcı oluyoruz.'
    },
    kampanya: {
      s: 'Yıl sonu kampanyası nedir?',
      c: '31 Aralık\'a kadar anlaşan işletmelere web sitesiyle birlikte QR menü kartı, Instagram öne çıkan kapakları ve Google İşletme profili düzenlemesi hediye. Aralık\'ta yalnızca 3 işletmeyle çalışıyoruz.',
      l: [['Kampanyaya bak', kok + 'index.html#kampanya']]
    },
    iletisim: {
      s: 'Sizinle nasıl iletişime geçerim?',
      c: 'pikselmikser@gmail.com adresine yazabilir ya da Instagram\'da @pikselmikser hesabından ulaşabilirsiniz. İşletmenizin adını ve sektörünü yazmanız yeterli.',
      l: [['E-posta gönder', MAIL], ['Instagram', 'https://instagram.com/pikselmikser']]
    }
  };

  var w = document.createElement('div');
  w.className = 'sans';
  w.innerHTML =
    '<div class="sans-p" id="sans-p" role="dialog" aria-label="Pimi – yardım asistanı" hidden>' +
      '<div class="sans-ust"><img src="' + kok + 'img/pimi-uykulu.webp" alt=""><div><b>Pimi</b><span>Piksel Mikser asistanı</span></div>' +
      '<button class="sans-x" type="button" aria-label="Kapat">✕</button></div>' +
      '<div class="sans-akis" id="sans-akis" aria-live="polite"></div>' +
      '<div class="sans-sec" id="sans-sec"></div>' +
      '<p class="sans-not">Hazır yanıtlar verir; yazdıklarınızı kaydetmez ve hiçbir yere göndermez.</p>' +
    '</div>' +
    '<button class="sans-b" type="button" aria-label="Yardım asistanını aç" aria-controls="sans-p" aria-expanded="false">' +
      '<span class="sans-baloncuk">Nasıl yardımcı olabilirim?</span><img src="' + kok + 'img/pimi-uykulu.webp" alt=""></button>';
  document.body.appendChild(w);

  var p = w.querySelector('#sans-p'), b = w.querySelector('.sans-b'), akis = w.querySelector('#sans-akis'), sec = w.querySelector('#sans-sec');

  // Pimi'nin ruh halleri: uykulu, mutlu, sorgulu, uzgun
  var yuzler = w.querySelectorAll('img'), simdiki = 'uykulu', zaman = null, soruldu = false;
  ['mutlu', 'sorgulu', 'uzgun'].forEach(function (k) { var i = new Image(); i.src = kok + 'img/pimi-' + k + '.webp'; });
  function ruh(k, sure, sonra) {
    clearTimeout(zaman);
    if (k !== simdiki) {
      simdiki = k;
      yuzler.forEach(function (i) { i.src = kok + 'img/pimi-' + k + '.webp'; i.classList.remove('zipla'); void i.offsetWidth; i.classList.add('zipla'); });
    }
    if (sure) zaman = setTimeout(function () { ruh(sonra); }, sure);
  }
  b.addEventListener('mouseenter', function () { if (p.hidden) ruh('mutlu'); });
  b.addEventListener('mouseleave', function () { if (p.hidden) ruh('uykulu', 0); });

  function mesaj(metin, kim, linkler) {
    var m = document.createElement('div');
    m.className = 'sans-m ' + kim;
    m.textContent = metin;
    if (linkler) {
      var l = document.createElement('div'); l.className = 'sans-l';
      linkler.forEach(function (x) {
        var a = document.createElement('a'); a.href = x[1]; a.textContent = x[0];
        if (x[1].indexOf('http') === 0) { a.target = '_blank'; a.rel = 'noopener'; }
        l.appendChild(a);
      });
      m.appendChild(l);
    }
    akis.appendChild(m);
    akis.scrollTop = akis.scrollHeight;
  }
  function secenekler() {
    sec.innerHTML = '';
    Object.keys(cevaplar).forEach(function (k) {
      var x = document.createElement('button'); x.type = 'button'; x.textContent = cevaplar[k].s;
      x.onclick = function () {
        mesaj(cevaplar[k].s, 'ben'); soruldu = true;
        setTimeout(function () { mesaj(cevaplar[k].c, 'o', cevaplar[k].l); ruh('mutlu', 4000, 'sorgulu'); }, 280);
      };
      sec.appendChild(x);
    });
  }
  var ilk = true;
  function ac() {
    p.hidden = false; b.setAttribute('aria-expanded', 'true'); w.classList.add('acik'); ruh('sorgulu');
    if (ilk) { ilk = false; mesaj('Merhaba, ben Pimi! Size nasıl yardımcı olabilirim? Aşağıdan bir konu seçin.', 'o'); secenekler(); }
  }
  function kapa() {
    p.hidden = true; b.setAttribute('aria-expanded', 'false'); w.classList.remove('acik');
    if (soruldu) ruh('mutlu', 2500, 'uykulu'); else ruh('uzgun', 2500, 'uykulu');
    soruldu = false;
  }
  b.onclick = function () { p.hidden ? ac() : kapa(); };
  w.querySelector('.sans-x').onclick = kapa;
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !p.hidden) kapa(); });
  setTimeout(function () { w.classList.add('selam'); if (p.hidden) ruh('mutlu'); }, 2500);
  setTimeout(function () { w.classList.remove('selam'); if (p.hidden) ruh('uykulu'); }, 11000);
})();

/* ---------- Sabit üst menü ve yukarı çık butonu ---------- */
(function () {
  var hd = document.querySelector('.hd');
  var y = document.createElement('button');
  y.type = 'button'; y.className = 'yukari'; y.setAttribute('aria-label', 'Sayfanın başına dön');
  y.innerHTML = '<svg width="22" height="22" viewBox="0 0 11 11" shape-rendering="crispEdges" aria-hidden="true"><path fill="#F9B410" d="M5 1h1v1h1v1h1v1h1v1H8V4H7v6H4V4H3v1H2V4h1V3h1V2h1z"/></svg>';
  y.onclick = function () { window.scrollTo({ top: 0, behavior: 'smooth' }); };
  document.body.appendChild(y);
  function bak() {
    var s = window.scrollY;
    if (hd) hd.classList.toggle('yapis', s > 40);
    y.classList.toggle('gor', s > 700);
  }
  window.addEventListener('scroll', bak, { passive: true });
  bak();
})();
