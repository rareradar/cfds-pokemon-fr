/* Reflet des cartes au pointeur (repris de « Nuit »), légère profondeur des fonds au pointeur et au défilement. */
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var racine = document.documentElement, fonds = document.querySelectorAll('.fond'), zone = document.querySelector('.spread'), attente = false, x = innerWidth / 2, y = innerHeight / 2;
  function borne(v) { return Math.min(1, Math.max(0, v)); }
  function peindre() {
    attente = false;
    racine.style.setProperty('--px', (x / innerWidth - .5).toFixed(3));
    racine.style.setProperty('--py', (y / innerHeight - .5).toFixed(3));
    fonds.forEach(function (f) {
      var r = f.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) f.style.setProperty('--s', ((r.top + r.height / 2 - innerHeight / 2) / innerHeight).toFixed(3));
    });
    if (zone && zone.classList.contains('suit')) zone.querySelectorAll('.spread__cards a').forEach(function (c) {
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', borne((x - r.left) / r.width).toFixed(3));
      c.style.setProperty('--my', borne((y - r.top) / r.height).toFixed(3));
    });
  }
  function demander() { if (!attente) { attente = true; requestAnimationFrame(peindre); } }
  addEventListener('scroll', demander, { passive: true });
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    addEventListener('pointermove', function (e) { x = e.clientX; y = e.clientY; demander(); });
    if (zone) {
      zone.addEventListener('pointerenter', function () { zone.classList.add('suit'); });
      zone.addEventListener('pointerleave', function () { zone.classList.remove('suit'); });
    }
  }
})();
/* Mouvement : profondeur des illustrations au défilement, et entrée unique de chaque bande. Rien si l'utilisateur a réduit les animations. */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('anim');
  var bandes = document.querySelectorAll('.rayon'), arts = document.querySelectorAll('.coupe'), attente = false;
  function peindre() {
    attente = false;
    arts.forEach(function (a) {
      var r = a.closest('.rayon').getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      var s = (r.top + r.height / 2 - innerHeight / 2) / ((innerHeight + r.height) / 2);
      a.style.setProperty('--d', Math.max(-1, Math.min(1, s)).toFixed(3));
    });
  }
  function demander() { if (!attente) { attente = true; requestAnimationFrame(peindre); } }
  addEventListener('scroll', demander, { passive: true });
  addEventListener('resize', demander);
  peindre();
  var oeil = new IntersectionObserver(function (vus) {
    vus.forEach(function (v) { if (v.isIntersecting) { v.target.classList.add('vu'); oeil.unobserve(v.target); } });
  }, { rootMargin: '0px 0px -18% 0px' });
  bandes.forEach(function (b) { oeil.observe(b); });
})();
/* Recherche sur les titres et descriptions, dans la page (aucune requête). */
(function () {
  var q = document.getElementById('q'), out = document.getElementById('resultats'), src = document.getElementById('articles-index');
  if (!q || !out || !src) return;
  var norm = function (s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
  var fiches = JSON.parse(src.textContent).map(function (f) { f.k = norm(f.t + ' ' + f.d + ' ' + f.m); return f; });
  q.form.addEventListener('submit', function (e) { e.preventDefault(); chercher(); q.focus(); });
  q.addEventListener('input', chercher);
  function ligne(f) {
    var li = document.createElement('li'), a = document.createElement('a'), s = document.createElement('small');
    a.href = f.u; a.textContent = f.t; s.textContent = f.d; li.appendChild(a); li.appendChild(s); return li;
  }
  function chercher() {
    var mots = norm(q.value).split(/\s+/).filter(Boolean);
    out.textContent = '';
    if (!mots.length) { out.hidden = true; return; }
    var hits = fiches.filter(function (f) { return mots.every(function (w) { return f.k.indexOf(w) > -1; }); });
    hits.slice(0, 6).forEach(function (f) { out.appendChild(ligne(f)); });
    if (!hits.length) {
      var li = document.createElement('li'); li.className = 'none';
      li.textContent = 'Aucun article pour « ' + q.value + ' ». Essaie un nom d\'extension, d\'accessoire ou de plateforme.';
      out.appendChild(li);
    }
    out.hidden = false;
  }
})();
/* Une extension sortie depuis la dernière construction du site n'est plus « à venir ». */
document.querySelectorAll('.sets .a-venir').forEach(function (li) {
  if (new Date(li.dataset.date + 'T00:00:00') > new Date()) return;
  li.classList.remove('a-venir'); var m = li.querySelector('.mention'); if (m) m.remove();
});
/* Tableaux : enveloppe défilante, libellés de colonne pour l'empilement mobile ; espaces avant : ? ! ; sommaire replié sur mobile. */
(function () {
  document.querySelectorAll('.prose table').forEach(function (t) {
    var w = document.createElement('div'); w.className = 'table-wrap'; t.parentNode.insertBefore(w, t); w.appendChild(t);
    if (t.scrollWidth > w.clientWidth + 1) { w.tabIndex = 0; w.setAttribute('role', 'region'); w.setAttribute('aria-label', 'Tableau à faire défiler'); }
    var heads = [].map.call(t.querySelectorAll('thead th'), function (th) { return th.textContent.trim(); });
    t.querySelectorAll('tbody tr').forEach(function (tr) { [].forEach.call(tr.children, function (td, i) { td.setAttribute('data-label', heads[i] || ''); }); });
  });
  var toc = document.querySelector('.toc');
  if (toc && matchMedia('(max-width: 61.99rem)').matches) toc.open = false;
})();
  /* Share buttons : Copy link + Web Share API natif (mobile-first) */
  (function () {
    var copyBtn = document.querySelector('.share-btn--copy');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var url = copyBtn.dataset.shareUrl;
        var label = copyBtn.querySelector('[data-copy-label]');
        var prev = label ? label.textContent : '';
        var done = function () {
          copyBtn.classList.add('is-copied');
          if (label) label.textContent = 'Copié !';
          setTimeout(function () {
            copyBtn.classList.remove('is-copied');
            if (label) label.textContent = prev;
          }, 1800);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(done);
        } else {
          var ta = document.createElement('textarea');
          ta.value = url;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); done(); } catch (e) {}
          document.body.removeChild(ta);
        }
      });
    }

    var nativeBtn = document.querySelector('.share-btn--native');
    if (nativeBtn && navigator.share) {
      nativeBtn.hidden = false;
      nativeBtn.addEventListener('click', function () {
        navigator.share({
          title: nativeBtn.dataset.shareTitle,
          text: nativeBtn.dataset.shareText,
          url: nativeBtn.dataset.shareUrl
        }).catch(function () { /* user cancelled */ });
      });
    }
  }());
  /* Liens affiliés et externes : nouvel onglet + attributs rel sécurité/SEO */
  (function () {
    (function () {
      var selector = 'a[href*="amazon."], a[href*="cardmarket."], a[href*="ebay."], a[href*="pokemon.com"], a[href*="pokebeach"], a[href*="bulbapedia"], a[href*="vaultx"], a[href*="ultrapro"]';
      document.querySelectorAll(selector).forEach(function (a) {
        a.setAttribute('target', '_blank');
        var rel = (a.getAttribute('rel') || '').split(/\s+/).filter(Boolean);
        var add = ['noopener', 'noreferrer'];
        /* sponsored pour les liens à commission (Amazon tag=, eBay Partner Network campid=) */
        if (/[?&]tag=/.test(a.href) || a.href.indexOf('campid=') !== -1) add.push('sponsored');
        add.forEach(function (t) { if (rel.indexOf(t) === -1) rel.push(t); });
        a.setAttribute('rel', rel.join(' '));
      });
    }());
  }());
