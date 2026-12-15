/* Areál Zastávka – společné skripty: hlavička, mapa, posuvníky, lightbox */
(function () {
  var A = window.AREAL, NS = 'http://www.w3.org/2000/svg';
  var LOCAL = /^(localhost|127\.|0\.0\.0\.0)/.test(location.hostname) || location.protocol === 'file:';
  window.SRC = function (p) { return p ? (p.charAt(0) === '/' ? p : '/' + p) : p; };
  window.MOD = function (id) { for (var i = 0; i < A.modules.length; i++) if (A.modules[i].id === id) return A.modules[i]; return null; };
  window.MODS = function (f) { return A.modules.filter(typeof f === 'function' ? f : function (m) { return m.phase === f; }); };
  window.HREF = function (m) { var id = m.id.toLowerCase(); return LOCAL ? '/modul.html#' + id : '/modul/' + id; };
  window.PHASE = {
    g: { name: 'Plán zefektivnění', when: 'do 2035', long: 'Plán zefektivnění podle pachtovní smlouvy, do konce pachtu' },
    o: { name: 'Vize po 2035', when: 'po 2035', long: 'Dlouhodobá vize po konci pachtu, katalog k diskuzi' },
    b: { name: 'Stávající objekty po 2035', when: 'po 2035', long: 'Jednotný vzhled stávajících objektů po konci pachtu' }
  };
  window.WAVE = { 2: 'Základ: sítě a plochy', 3: 'Služba městu', 4: 'Vstup, komín a vzhled', 5: 'Campus a HUB', 6: 'Nové haly' };

  /* hlavička */
  var nav = document.querySelector('.hd');
  if (nav) {
    var here = location.pathname.replace(/\.html$/, '').replace(/\/$/, '') || '/';
    nav.querySelectorAll('nav a').forEach(function (a) {
      var h = a.getAttribute('href').replace(/\.html$/, '');
      if (h === here || (h === '/index' && here === '/')) a.classList.add('on');
    });
    var btn = nav.querySelector('.hd-menu');
    if (btn) btn.addEventListener('click', function () { nav.classList.toggle('open'); });
    var solid = function () { nav.classList.toggle('solid', scrollY > 40 || !nav.classList.contains('hd-over')); };
    addEventListener('scroll', solid, { passive: true }); solid();
  }

  /* mapa */
  function parse(s) { return s.trim().split(/\s+/).map(function (p) { return p.split(',').map(Number); }); }
  function centroid(pts) { var x = 0, y = 0; pts.forEach(function (p) { x += p[0]; y += p[1]; }); return [x / pts.length, y / pts.length]; }
  window.buildMap = function (svg, o) {
    o = o || {};
    var im = document.createElementNS(NS, 'image');
    im.setAttribute('href', '/img/mapa_base.jpg'); im.setAttribute('width', 1120); im.setAttribute('height', 934);
    svg.appendChild(im);
    var gB = document.createElementNS(NS, 'g'), gL = document.createElementNS(NS, 'g');
    svg.appendChild(gB); svg.appendChild(gL);
    var all = [];
    A.modules.forEach(function (m) {
      (m.polys || []).forEach(function (pid, i) {
        var p = document.createElementNS(NS, 'polygon');
        p.setAttribute('points', A.poly[pid]);
        p.setAttribute('class', 'blk ' + m.phase + (m.id === 'vJ' ? ' kom' : ''));
        p.dataset.id = m.id; p.dataset.ph = m.phase;
        if (o.click !== false) {
          p.setAttribute('tabindex', '0'); p.setAttribute('role', 'link'); p.setAttribute('aria-label', m.name);
          p.addEventListener('click', function () { (o.onClick || function (m) { location.href = HREF(m); })(m, p); });
          p.addEventListener('keydown', function (e) { if (e.key === 'Enter') p.dispatchEvent(new Event('click')); });
        }
        if (o.onHover) {
          p.addEventListener('mouseenter', function (e) { o.onHover(m, e); });
          p.addEventListener('mousemove', function (e) { o.onHover(m, e); });
          p.addEventListener('mouseleave', function () { o.onHover(null); });
        }
        gB.appendChild(p); all.push(p);
        if (o.labels !== false && i === 0) {
          var c = centroid(parse(A.poly[pid])), t = document.createElementNS(NS, 'text');
          if (m.id === 'vJ') { c = [c[0] - 2, c[1] - 30]; }
          t.setAttribute('x', c[0]); t.setAttribute('y', c[1]);
          t.setAttribute('class', 'lbl' + (m.id === 'vJ' ? ' lbl-k' : ''));
          t.dataset.id = m.id; t.dataset.ph = m.phase;
          t.textContent = m.code; gL.appendChild(t);
        }
      });
    });
    var api = {
      show: function (fn) { svg.querySelectorAll('[data-id]').forEach(function (e) { e.classList.toggle('off', !fn(MOD(e.dataset.id))); }); },
      dim: function (fn) { svg.querySelectorAll('[data-id]').forEach(function (e) { e.classList.toggle('dim', !fn(MOD(e.dataset.id))); }); },
      sel: function (id) { all.forEach(function (e) { e.classList.toggle('sel', e.dataset.id === id); }); }
    };
    return api;
  };

  /* posuvník dnes / návrh */
  window.initBA = function (root) {
    (root || document).querySelectorAll('[data-ba]').forEach(function (f) {
      var r = f.querySelector('input'), b = f.querySelector('.ba-b'), h = f.querySelector('.ba-h');
      function set() { b.style.clipPath = 'inset(0 0 0 ' + r.value + '%)'; h.style.left = r.value + '%'; }
      r.addEventListener('input', set); set();
    });
  };
  window.baHTML = function (a, b, alt, cls) {
    return '<figure class="ba ' + (cls || '') + '" data-ba><img src="' + SRC(a) + '" alt="Dnes"><div class="ba-b"><img src="' + SRC(b) + '" alt="' + (alt || 'Návrh') + '"></div>' +
      '<span class="ba-l">Dnes</span><span class="ba-r">Návrh</span><input type="range" min="0" max="100" value="50" aria-label="Porovnání dnes a návrh"><span class="ba-h" aria-hidden="true"></span></figure>';
  };

  /* odkrývání při posunu */
  window.reveal = function () {
    if (!('IntersectionObserver' in window)) { document.querySelectorAll('.rv').forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: .1 });
    document.querySelectorAll('.rv:not(.in)').forEach(function (e) { io.observe(e); });
  };

  /* lightbox */
  var lb = document.createElement('div'); lb.className = 'lb'; lb.hidden = true;
  lb.innerHTML = '<img alt=""><p></p><button aria-label="Zavřít">×</button>';
  document.body.appendChild(lb);
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (t.matches && t.matches('[data-zoom] img, img[data-zoom]')) {
      lb.querySelector('img').src = t.src; lb.querySelector('p').textContent = t.alt || ''; lb.hidden = false;
    } else if (!lb.hidden && (t === lb || t.tagName === 'BUTTON' && t.parentNode === lb)) lb.hidden = true;
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') lb.hidden = true; });
})();

function INSP_ALL(){var I=window.AREAL.insp||{},o=[];['vE','vF','vJ'].forEach(function(k){(I[k]||[]).forEach(function(x){o.push(x)})});return o}
function inspHTML(l){return l.map(function(x){return '<figure class="ins"><img src="'+SRC(x[0])+'" alt="'+x[1]+', '+x[2]+'" loading="lazy"><figcaption><b>'+x[1]+'</b><small>'+x[2]+'</small><span>'+x[3]+'</span></figcaption></figure>'}).join('')}
function origHTML(){return [['/historie-03-2026/faze1.html','img/vize_brana.jpg','Fáze 1 · březen 2026','Řemeslný HUB','Kontejnerové dílny a sklady podél ulice'],
 ['/historie-03-2026/faze2.html','img/vize_campus.jpg','Fáze 2 · březen 2026','Smart Campus','Zelené střechy, promenáda, makerspace, příklady ze zahraničí'],
 ['/historie-03-2026/strategie.html','img/mapa_base.jpg','Strategie Prahy','Soulad s plány města','Strategický plán, Metropolitní plán, klimatický plán']].map(function(o){
 return '<a class="oc" href="'+o[0]+'"><img src="'+SRC(o[1])+'" alt="" loading="lazy"><div><small>'+o[2]+'</small><b>'+o[3]+'</b><span>'+o[4]+'</span><i>Otevřít původní stránku →</i></div></a>'}).join('')}
