(() => {
  const D = window.AREAL, M = D.modules, byId = Object.fromEntries(M.map(m => [m.id, m]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const PH = { g: 'Plán zefektivnění · do roku 2035', o: 'Dlouhodobá vize · po roce 2035, k diskuzi', b: 'Stávající objekt · jednotný vzhled' };
  const PC = { g: 'var(--g)', o: 'var(--o)', b: 'var(--b)' };
  const pts = p => p.split(' ').map(s => s.split(',').map(Number));
  const centroid = p => { const a = pts(p); return a.reduce((s, q) => [s[0] + q[0] / a.length, s[1] + q[1] / a.length], [0, 0]); };
  const polyOwner = {};
  M.forEach(m => m.polys.forEach(k => polyOwner[k] = m.id));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const NS = 'http://www.w3.org/2000/svg';
  const PATH = !!document.querySelector('meta[name=routing][content=path]');

  /* nav */
  const nav = $('#nav'), bar = $('#navBar'), links = $$('.nav nav a');
  const secs = links.map(a => $(a.getAttribute('href')));
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle('solid', y > innerHeight * 0.6);
    bar.style.width = (h > 0 ? y / h * 100 : 0) + '%';
    let act = -1; secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * 0.4) act = i; });
    links.forEach((a, i) => a.classList.toggle('act', i === act));
    if (!reduce) {
      const hi = $('#heroImg'); if (y < innerHeight * 1.2) hi.style.transform = `translate3d(0,${y * 0.28}px,0)`;
      const vb = $('.vize-band img'); const r = vb.parentElement.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) vb.style.transform = `translate3d(0,${(r.top - innerHeight) * 0.12}px,0)`;
    }
    tl();
  };

  /* reveal + counters */
  const count = el => {
    const to = +el.dataset.count, plain = 'plain' in el.dataset, sp = el.dataset.fmt === 'space';
    if (reduce) return;
    const t0 = performance.now(), dur = 1400, from = plain ? to - 9 : 0;
    const f = n => sp ? Math.round(n).toLocaleString('cs-CZ').replace(/\s/g, ' ') : String(Math.round(n));
    const step = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = f(from + (to - from) * e); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target; el.classList.add('in'); io.unobserve(el);
    $$('[data-count]', el).forEach(count);
    if (el.id === 'limit') $$('.limit-bar > *', el).forEach((s, i) => s.style.transitionDelay = (i * 90) + 'ms');
  }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  const watch = root => $$('.reveal', root).forEach((el, i) => { if (!el.style.transitionDelay && el.parentElement.children.length > 1) el.style.transitionDelay = Math.min(i % 6, 5) * 70 + 'ms'; io.observe(el); });

  /* map */
  const svg = $('#mapSvg'), gB = $('#mapBlocks'), gL = $('#mapLabels'), tip = $('#mapTip'), panel = $('#mapPanel');
  let filter = 'all', sel = null;
  Object.entries(D.poly).forEach(([k, p], i) => {
    const owner = polyOwner[k], ph = owner ? byId[owner].phase : 'n';
    const el = document.createElementNS(NS, 'polygon');
    el.setAttribute('points', p); el.setAttribute('class', 'blk ' + ph); el.dataset.k = k;
    if (owner) { el.dataset.id = owner; el.setAttribute('tabindex', '0'); el.setAttribute('role', 'button'); el.setAttribute('aria-label', byId[owner].name); }
    gB.appendChild(el);
    if (owner) {
      const [x, y] = centroid(p), t = document.createElementNS(NS, 'text');
      t.setAttribute('x', x.toFixed(0)); t.setAttribute('y', y.toFixed(0));
      t.setAttribute('class', 'lbl' + (k === 'gE2' || k === 'bG' ? ' s' : '')); t.dataset.id = owner;
      t.textContent = byId[owner].code; gL.appendChild(t);
    }
  });
  const applyFilter = f => {
    filter = f;
    $$('.chip').forEach(c => { const on = c.dataset.filter === f; c.classList.toggle('on', on); c.setAttribute('aria-selected', on); });
    $$('.blk[data-id], .lbl').forEach(el => { const d = f !== 'all' && byId[el.dataset.id].phase !== f; el.classList.toggle('dim', d); });
  };
  $$('.chip').forEach(c => c.addEventListener('click', () => applyFilter(c.dataset.filter)));
  $$('[data-filter].lg').forEach(a => a.addEventListener('click', () => applyFilter(a.dataset.filter)));
  const showPanel = id => {
    const m = byId[id]; sel = id;
    $$('.blk').forEach(b => b.classList.toggle('sel', b.dataset.id === id));
    panel.className = 'map-panel ' + m.phase;
    const facts = m.phase === 'g' ? `<div class="mp-facts"><div><b>${m.cost}</b><span>mil. Kč bez DPH</span></div><div><b>${m.done}</b><span>hotovo</span></div></div>` : '';
    panel.innerHTML = `<p class="mp-phase">${PH[m.phase]}</p>
      <p class="mp-title"><span class="k k-${m.phase}">${m.code}</span>${esc(m.name)}</p>
      <p class="mp-tag">${esc(m.tag)}</p>
      ${m.img ? `<div class="mp-img"><img src="${m.img}" alt="${esc(m.alt || m.name)}" loading="lazy"></div>` : ''}
      ${facts}
      <button class="btn" data-open="${m.id}">Detail modulu</button>`;
  };
  gB.addEventListener('click', e => { const id = e.target.dataset.id; if (id) { showPanel(id); if (innerWidth < 900) panel.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' }); } });
  gB.addEventListener('keydown', e => { const id = e.target.dataset.id; if (id && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); showPanel(id); } });
  gB.addEventListener('mousemove', e => {
    const id = e.target.dataset.id; if (!id) { tip.hidden = true; return; }
    const r = $('#map').getBoundingClientRect(), m = byId[id];
    tip.hidden = false; tip.textContent = `${m.code} · ${m.name}`;
    tip.style.left = (e.clientX - r.left) + 'px'; tip.style.top = (e.clientY - r.top) + 'px';
  });
  gB.addEventListener('mouseleave', () => tip.hidden = true);
  const mapIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; mapIO.disconnect();
    if (reduce) return;
    $$('.blk', gB).forEach((b, i) => { b.style.animationDelay = (i * 45) + 'ms'; b.classList.add('draw'); });
  }), { threshold: 0.25 });
  mapIO.observe(svg);

  /* mini map for cards and drawer */
  const miniMap = (m, pad = 90) => {
    if (!m.polys.length) return '';
    const all = m.polys.flatMap(k => pts(D.poly[k]));
    let x0 = Math.min(...all.map(p => p[0])) - pad, y0 = Math.min(...all.map(p => p[1])) - pad;
    let x1 = Math.max(...all.map(p => p[0])) + pad, y1 = Math.max(...all.map(p => p[1])) + pad;
    let w = x1 - x0, h = y1 - y0; const ar = 16 / 10;
    if (w / h < ar) { const nw = h * ar; x0 -= (nw - w) / 2; w = nw; } else { const nh = w / ar; y0 -= (nh - h) / 2; h = nh; }
    const polys = Object.entries(D.poly).map(([k, p]) => {
      const own = polyOwner[k], hit = own === m.id;
      return `<polygon points="${p}" fill="${hit ? PC[m.phase] : '#9aa5ad'}" fill-opacity="${hit ? 1 : 0.35}" stroke="#fff" stroke-width="${hit ? 3 : 1.5}"/>`;
    }).join('');
    return `<svg viewBox="${x0.toFixed(0)} ${y0.toFixed(0)} ${w.toFixed(0)} ${h.toFixed(0)}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Poloha modulu v areálu"><image href="img/mapa_base.jpg" width="1120" height="934"/>${polys}</svg>`;
  };

  /* cards */
  const green = M.filter(m => m.phase === 'g');
  $('#cards').innerHTML = green.map(m => `
    <button class="card reveal" data-open="${m.id}" aria-label="Detail modulu ${m.code}: ${esc(m.name)}">
      <span class="k k-g">${m.code}</span>
      <div class="card-img">${m.img ? `<img src="${m.img}" alt="" loading="lazy">` : (m.polys.length ? miniMap(m, 140) : '')}</div>
      <div class="card-b"><h3>${esc(m.name)}</h3><p>${esc(m.tag)}</p>
      <div class="card-f"><span>${m.cost} mil. Kč</span><span>hotovo ${m.done}</span></div></div>
    </button>`).join('');

  /* catalog */
  const groups = {};
  M.filter(m => m.phase === 'o').forEach(m => (groups[m.group] = groups[m.group] || []).push(m));
  groups['Stávající objekty'] = M.filter(m => m.phase === 'b');
  $('#vgal').innerHTML = M.filter(m => m.phase === 'o' && m.img).map(m => `
    <button class="vg reveal" data-open="${m.id}"><img src="${m.img}" alt="" loading="lazy"><span><span class="k k-o">${m.code}</span>${esc(m.name)}</span></button>`).join('');
  $('#cat').innerHTML = Object.entries(groups).map(([g, list]) => `
    <div class="cat-g reveal"><h3>${esc(g)}</h3><ul>${list.map(m => `
      <li><button class="cat-it" data-open="${m.id}"><span class="k k-${m.phase}">${m.code}</span><span><b>${esc(m.name)}</b><span class="t">${esc(m.tag)}</span></span></button></li>`).join('')}
    </ul></div>`).join('');

  /* drawer with real URLs, so detail views show up in analytics */
  const dr = $('#dr'), drIn = $('#drIn'), bg = $('#drBg');
  let lastFocus = null;
  const order = M.map(m => m.id);
  const render = m => {
    const facts = m.phase === 'g'
      ? `<div class="dr-facts"><div><b>${m.cost}</b><span>mil. Kč bez DPH, odhad včetně rezervy</span></div><div><b>napůl</b><span>s městskou částí</span></div><div><b>${m.done}</b><span>dokončení</span></div></div>`
      : `<div class="dr-facts"><div><b>${m.phase === 'o' ? 'po 2035' : 'stávající'}</b><span>${m.phase === 'o' ? 'výhled bez ceny a bez závazku' : 'objekt zůstává'}</span></div><div><b>${esc(m.where)}</b><span>umístění</span></div></div>`;
    const ptsHtml = m.points ? `<ul class="dr-pts">${m.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : '';
    const day = m.day ? `<div class="day"><p class="mp-phase">Jeden den provozu</p><div class="day-bar" style="margin-top:10px"><span class="n">noc: tahače</span><span class="d">den: auta nájemců a návštěv</span><span class="n"></span></div><div class="day-ax"><span>0 h</span><span>6 h</span><span>22 h</span></div></div>` : '';
    const gal = m.gallery ? `<div class="dr-gal">${m.gallery.map(([src, cap]) => `<figure><img src="${src}" alt="${esc(cap)}" loading="lazy"><figcaption>${esc(cap)}</figcaption></figure>`).join('')}</div>`
      : (m.img ? `<div class="dr-gal"><figure><img src="${m.img}" alt="Ilustrační vizualizace" loading="lazy"><figcaption>Ilustrační vizualizace</figcaption></figure></div>` : '');
    const map = m.polys.length ? `<div class="dr-map">${miniMap(m, 160)}</div>` : `<p class="dr-note">Modul se týká celého areálu, proto nemá na mapě vlastní blok.</p>`;
    const note = m.phase === 'o' ? `<p class="dr-note">Katalog k diskuzi: rozsah, pořadí i podobu lze s městskou částí dohodnout jinak. Není součástí Plánu zefektivnění ani limitu.</p>`
      : m.phase === 'g' ? `<p class="dr-note">Do plánu jde horní odhad. Před realizací doložíme nabídky a dodavatele vybereme podle pravidel městské části.</p>` : '';
    const i = order.indexOf(m.id), prev = byId[order[(i - 1 + order.length) % order.length]], next = byId[order[(i + 1) % order.length]];
    dr.style.setProperty('--c', PC[m.phase]);
    drIn.innerHTML = `<div class="dr-head"><p class="dr-phase">${PH[m.phase]}</p><h2 id="drTitle"><span class="k k-${m.phase}">${m.code}</span>${esc(m.name)}</h2><p class="dr-tag">${esc(m.tag)}</p></div>
      <div class="dr-body">${facts}${ptsHtml}${day}${gal}${map}${note}
      <div class="dr-nav"><button data-open="${prev.id}">← ${prev.code} ${esc(prev.name)}</button><button data-open="${next.id}">${next.code} ${esc(next.name)} →</button></div></div>`;
    document.title = `${m.code} ${m.name} · Areál Zastávka`;
  };
  const open = (id, push = true) => {
    const m = byId[id]; if (!m) return;
    if (dr.hidden) lastFocus = document.activeElement;
    render(m); dr.scrollTop = 0;
    dr.hidden = false; bg.hidden = false; document.body.classList.add('lock');
    requestAnimationFrame(() => { dr.classList.add('in'); bg.classList.add('in'); });
    $('#drX').focus({ preventScroll: true });
    if (push) { if (PATH) { if (location.pathname !== '/' + m.path) history.pushState({ id }, '', '/' + m.path); } else location.hash = m.path.replace('/', '-'); }
  };
  const close = (push = true) => {
    if (dr.hidden) return;
    dr.classList.remove('in'); bg.classList.remove('in'); document.body.classList.remove('lock');
    setTimeout(() => { dr.hidden = true; bg.hidden = true; }, reduce ? 0 : 420);
    document.title = 'Vize a Plán rozvoje areálu Zastávka';
    if (push) { if (PATH) { if (location.pathname !== '/') history.pushState({}, '', '/'); } else if (location.hash) history.replaceState(null, '', location.pathname + location.search); }
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) { e.preventDefault(); open(b.dataset.open); } });
  $('#drX').addEventListener('click', () => close());
  bg.addEventListener('click', () => close());
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  const fromPath = () => {
    const p = PATH ? location.pathname.replace(/^\/|\/$/g, '').toLowerCase() : location.hash.slice(1).toLowerCase().replace('-', '/');
    const m = M.find(x => x.path === p); m ? open(m.id, false) : close(false);
  };
  addEventListener(PATH ? 'popstate' : 'hashchange', fromPath);

  /* lightbox for plans and visualisations */
  const lb = document.createElement('div'); lb.className = 'lb'; lb.hidden = true;
  lb.innerHTML = '<button class="lb-x" aria-label="Zavřít">×</button><img alt=""><p></p>';
  document.body.appendChild(lb);
  const lbClose = () => { lb.classList.remove('in'); setTimeout(() => lb.hidden = true, 200); };
  drIn.addEventListener('click', e => {
    const im = e.target.closest('.dr-gal img'); if (!im) return;
    $('img', lb).src = im.src; $('img', lb).alt = im.alt; $('p', lb).textContent = im.alt;
    lb.hidden = false; requestAnimationFrame(() => lb.classList.add('in'));
  });
  lb.addEventListener('click', lbClose);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !lb.hidden) { e.stopImmediatePropagation(); lbClose(); } }, true);

  /* before / after */
  $$('[data-ba]').forEach(f => { const r = $('input', f); const set = () => f.style.setProperty('--p', r.value + '%'); r.addEventListener('input', set); set(); });

  /* timeline progress */
  const tlEl = $('#tl'), tlItems = $$('li', tlEl);
  function tl() {
    const r = tlEl.getBoundingClientRect(), mid = innerHeight * 0.62;
    const p = Math.max(0, Math.min(r.height - 16, mid - r.top));
    tlEl.style.setProperty('--tp', p + 'px');
    const x = tlItems.find(li => li.classList.contains('tl-x'));
    if (x) tlEl.style.setProperty('--gEnd', ((x.offsetTop + 10) / Math.max(p, 1) * 100).toFixed(1) + '%');
    tlItems.forEach(li => li.classList.toggle('on', li.offsetTop + 10 < p));
  }

  watch(document);
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();
  fromPath();
})();
