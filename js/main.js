(() => {
  'use strict';

  const C = window.PORTFOLIO;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ramp = (v, a, b) => clamp((v - a) / ((b - a) || 1), 0, 1);
  const smooth = t => t * t * (3 - 2 * t);
  const rand = (a, b) => a + Math.random() * (b - a);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const D2R = Math.PI / 180;
  const INK = '#14161a';
  const root = document.documentElement;
  const rgb = h => /^#[0-9a-f]{6}$/i.test(h) ? [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)) : [128, 128, 128];
  const mix = (a, b, t) => { const A = rgb(a), B = rgb(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  const lum = h => { const [r, g, b] = rgb(h); return (r * .299 + g * .587 + b * .114) / 255; };

  /* =====================================================================
     1. Content
     ===================================================================== */
  const hero = $('#hero'), about = $('#about'), work = $('#work'), exp = $('#experience'), contact = $('#contact');
  const nameEl = $('.hero__name');

  function renderContent() {
    document.title = `${C.fullName || C.name}, ${C.role.toLowerCase()}`;

    // hero
    nameEl.setAttribute('aria-label', C.name);
    nameEl.innerHTML = [...C.name.toUpperCase()].map((ch, i) =>
      `<span class="hl" aria-hidden="true" style="--i:${i};--r:${(i % 2 ? 1 : -1) * (12 + i * 5)}deg"><span class="hl__in">${esc(ch)}</span></span>`).join('');
    $('.hero__role-text').textContent = C.role;

    // about
    $('.about__label').textContent = C.about.label;
    $('.about__title').innerHTML = `${esc(C.about.headline[0])}<br><span class="dim">${esc(C.about.headline[1] || '')}</span>`;
    $('.about__body').innerHTML = C.about.body.split(/\s+/).map(w => `<span class="rw">${esc(w)}</span>`).join(' ');
    $('.about__cta-text').textContent = C.about.cta;
    $('.stickers').innerHTML = stickerArt();

    // work
    $('.work .title').textContent = C.work.title;
    $('.work__blurb').textContent = C.work.blurb;
    const rots = [-4, 2.6, -1.8, 3.2, -2.4, 3.6], dys = [46, 0, 84, 20, 70, 6], tapes = [-4, 3, -2, 5, -3, 2];
    const ext = h => /^https?:/.test(h || '') ? ' target="_blank" rel="noopener"' : '';
    $('.cards').innerHTML =
      `<svg class="cards__thread" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 62C14 20 26 88 42 52S66 6 80 40s14 40 20 22"/></svg>` +
      C.work.projects.map((p, i) => `
      <a class="card" href="${esc(p.href || '#')}"${ext(p.href)} style="--n:${i % 3};--rot:${rots[i % 6]}deg;--dy:${dys[i % 6]}px;--tape:${tapes[i % 6]}deg;--accent-c:${esc(p.accent || '#ffcf3f')}">
        <span class="card__inner">
          <span class="card__tape"></span>
          <span class="card__cover">${p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy">` : coverArt(p.cover, p.accent || '#ffcf3f')}</span>
          <span class="card__foot">
            <span>
              <span class="card__kind">${esc(p.kind)}${p.note ? `, ${esc(p.note)}` : ''}</span>
              <span class="card__title">${esc(p.title)}</span>
              ${p.text ? `<span class="card__text">${esc(p.text)}</span>` : ''}
            </span>
            <span class="card__go" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
          </span>
        </span>
      </a>`).join('');

    // archive (preserved builds)
    const archWrap = $('.archive-wrap');
    if (archWrap && C.work.archive && C.work.archive.length) {
      archWrap.innerHTML =
        `<div class="archive-head"><p class="label mono">${esc(C.work.archiveTitle || 'All Archived Builds')}</p><span class="label mono">${C.work.archive.length} links</span></div>` +
        `<div class="archive-grid">` +
        C.work.archive.map(a => `
          <a class="archive-item" href="${esc(a.href)}" target="_blank" rel="noopener">
            <span class="archive-item__meta">
              <span class="archive-item__kind">${esc(a.kind)}</span>
              <span class="archive-item__title">${esc(a.title)}</span>
            </span>
            <span class="archive-item__arrow" aria-hidden="true">↗</span>
          </a>`).join('') +
        `</div>`;
    }

    // experience
    $('.exp__label').textContent = C.experience.label;
    $('.exp .title').textContent = C.experience.title;
    $('.route').insertAdjacentHTML('beforeend', C.experience.items.map((it, i) => `
      <article class="stop ${i % 2 ? 'stop--right' : 'stop--left'}">
        <span class="stop__node" aria-hidden="true"></span>
        <div class="stop__body">
          <p class="stop__when">${esc(it.when)}</p>
          <h3 class="stop__title">${esc(it.title)}</h3>
          <p class="stop__org">${esc(it.org)}</p>
          <p class="stop__sum">${esc(it.summary)}</p>
          <ul class="chips">${(it.stack || []).map(s => `<li class="chip">${esc(s)}</li>`).join('')}</ul>
        </div>
      </article>`).join(''));

    // contact
    $('.contact__label').textContent = C.contact.label;
    $('.contact__title').innerHTML = `${esc(C.contact.headline[0])}<br>${esc(C.contact.headline[1] || '')}<span class="cursor nosplit" aria-hidden="true"></span>`;
    const cm = $('.contact__mail'), fm = $('.foot__mail'), cp = $('.contact__copy');
    if (C.contact.email) {
      cm.href = fm.href = `mailto:${C.contact.email}`;
      cm.textContent = C.contact.email;
      fm.innerHTML = `${esc(C.contact.email)} <span aria-hidden="true">↗</span>`;
    } else {
      const pr = C.contact.primary || C.contact.links[0];
      cm.href = pr.href; cm.target = '_blank'; cm.rel = 'noopener';
      cm.innerHTML = `${esc(pr.label)} <span aria-hidden="true">↗</span>`;
      fm.remove(); cp.remove();
    }
    $('.foot__links').innerHTML = C.contact.links.map(l =>
      `<a class="foot__link" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} <span aria-hidden="true">↗</span></a>`).join('');
  }

  /* ---------- artwork ---------- */
  function chairArt() {
    const s = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
    return `
      <path d="M0 98-92 126M0 98 92 126M0 98-44 134M0 98 44 134M0 98 0 138" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>
      <path class="d" d="M0 98-92 126M0 98 92 126M0 98-44 134M0 98 44 134M0 98 0 138" fill="none" stroke="#4a5262" stroke-width="5" stroke-linecap="round"/>
      <g fill="${INK}" ${s}><circle cx="-94" cy="132" r="8.5"/><circle cx="94" cy="132" r="8.5"/><circle cx="-45" cy="140" r="8.5"/><circle cx="45" cy="140" r="8.5"/><circle cx="0" cy="144" r="8.5"/></g>
      <rect x="-9" y="28" width="18" height="72" rx="4" fill="#5a6475" ${s}/>
      <path d="M-66-8-77-166q-2-40 35-42h84q37 2 35 42L66-8z" fill="#262c38" ${s}/>
      <path class="d" d="M-50-30-59-160q-1-28 25-30h68q26 2 25 30L50-30" fill="none" stroke="#434c5d" stroke-width="2.5"/>
      <path class="d" d="M-57-138H57M-54-100H54M-52-62H52" fill="none" stroke="#434c5d" stroke-width="2"/>
      <path d="M-84 0-93-48M84 0 93-48" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
      <rect x="-116" y="-61" width="48" height="14" rx="7" fill="#394150" ${s}/>
      <rect x="68" y="-61" width="48" height="14" rx="7" fill="#394150" ${s}/>
      <path d="M-90 2q-2-14 18-14H72q20 0 18 14l-4 22q-2 10-18 10H-68q-16 0-18-10z" fill="#1d222c" ${s}/>
      <path class="d" d="M-70 4Q0 14 70 4" fill="none" stroke="#434c5d" stroke-width="2.5" stroke-linecap="round"/>`;
  }

  function mugArt() {
    const c = C.character || {};
    const cream = c.cream || '#fff6e2', stripe = c.hoodie || '#ff5a2b';
    const o = `stroke="#fff" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"`;
    const s = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
    return `<svg viewBox="0 0 80 96">
      <g class="mug-steam" fill="none" stroke-linecap="round">
        <path d="M27 32q-6-7 0-13t0-12" stroke="${INK}" stroke-width="5" opacity=".18"/>
        <path d="M40 29q-6-7 0-12t0-11" stroke="#fff" stroke-width="3.6"/>
        <path d="M27 32q-6-7 0-13t0-12" stroke="#fff" stroke-width="3.6"/>
      </g>
      <g class="mug-drops" fill="#4a2c1a" stroke="${INK}" stroke-width="2">
        <circle cx="20" cy="18" r="4.2"/>
        <circle cx="38" cy="8" r="3.1"/>
        <circle cx="52" cy="20" r="2.6"/>
      </g>
      <g ${o}>
        <path d="M51 48q17 0 17 12T51 72" fill="none" stroke="#fff" stroke-width="14"/>
        <path d="M16 40h36l-3 41q-15 6-30 0z" fill="#fff"/>
      </g>
      <path d="M51 48q17 0 17 12T51 72" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
      <path d="M51 48q17 0 17 12T51 72" fill="none" stroke="${cream}" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M16 40h36l-3 41q-15 6-30 0z" fill="${cream}" ${s}/>
      <path d="M17 55h34l-.6 9H17.6z" fill="${stripe}"/>
      <ellipse cx="34" cy="40" rx="18" ry="5" fill="#4a2c1a" ${s}/>
      <path d="M23 40q11-3 22 0" fill="none" stroke="#8a5a3c" stroke-width="2" stroke-linecap="round"/>
    </svg>`;
  }

  function pspArt() {
    const o = `stroke="#fff" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"`;
    const s = `stroke="${INK}" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"`;
    return `<svg viewBox="0 0 120 70">
      <defs>
        <clipPath id="pspScr"><rect x="33" y="16" width="54" height="33" rx="3"/></clipPath>
        <linearGradient id="pspLcd" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#0f2b4c"/>
          <stop offset="0.55" stop-color="#1d6fa3"/>
          <stop offset="1" stop-color="#22d3ee"/>
        </linearGradient>
      </defs>
      <g ${o}>
        <rect x="24" y="9" width="22" height="10" rx="4" fill="#fff"/>
        <rect x="74" y="9" width="22" height="10" rx="4" fill="#fff"/>
        <rect x="8" y="12" width="104" height="47" rx="22" fill="#fff"/>
      </g>
      <rect x="24" y="9" width="22" height="8" rx="4" fill="#3a4358" ${s}/>
      <rect x="74" y="9" width="22" height="8" rx="4" fill="#3a4358" ${s}/>
      <rect x="8" y="12" width="104" height="47" rx="22" fill="#1e2432" ${s}/>
      <path d="M25 14h70q12 0 15 9H10q3-9 15-9z" fill="#31394e" opacity=".75"/>
      <rect x="31" y="14" width="58" height="37" rx="4" fill="#0d1119" stroke="${INK}" stroke-width="2"/>
      <g clip-path="url(#pspScr)">
        <rect x="33" y="16" width="54" height="33" fill="url(#pspLcd)"/>
        <rect class="psp-screen-glow" x="33" y="16" width="54" height="33" fill="#7ce8ff" opacity=".28"/>
        <polygon class="psp-sheen" points="32,14 48,14 38,51 22,51" fill="#fff" opacity=".35"/>
      </g>
      <g fill="#12161f" stroke="#47536b" stroke-width="1">
        <path d="M19 24h5v4h4v5h-4v4h-5v-4h-4v-5h4z"/>
      </g>
      <circle cx="21.5" cy="46.5" r="4.5" fill="#12161f" stroke="#53607a" stroke-width="1.3"/>
      <circle cx="98.5" cy="24.5" r="2.6" fill="#57d38c"/>
      <circle cx="104" cy="30.5" r="2.6" fill="#ff6b81"/>
      <circle cx="98.5" cy="36.5" r="2.6" fill="#63b3ed"/>
      <circle cx="93" cy="30.5" r="2.6" fill="#d69eff"/>
      <circle cx="60" cy="54.2" r="2.1" fill="#9aa8c7"/>
      <rect x="44" y="53" width="8" height="2.6" rx="1.3" fill="#6a7794"/>
      <rect x="68" y="53" width="8" height="2.6" rx="1.3" fill="#6a7794"/>
      <circle cx="104" cy="44" r="1.4" fill="#00ff88"/>
    </svg>`;
  }

  function coverArt(type, accent) {
    const a = esc(accent);
    if (type === 'terminal') return `
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="400" height="300" fill="#10131b"/>
        <rect x="26" y="28" width="348" height="244" rx="12" fill="#181c27" stroke="#2a3040"/>
        <circle cx="48" cy="48" r="5" fill="#ff6b5e"/><circle cx="66" cy="48" r="5" fill="#ffc94a"/><circle cx="84" cy="48" r="5" fill="#57d38c"/>
        <g font-family="JetBrains Mono, monospace" font-size="15">
          <text x="46" y="96" fill="#7f8aa3">$ <tspan fill="#fff">naimish deploy</tspan> <tspan fill="${a}">--prod</tspan></text>
          <text x="46" y="126" fill="#57d38c">✓ <tspan fill="#aab4c8">build finished in 1.8s</tspan></text>
          <text x="46" y="152" fill="#57d38c">✓ <tspan fill="#aab4c8">142 files uploaded</tspan></text>
          <text x="46" y="178" fill="#57d38c">✓ <tspan fill="#aab4c8">health checks green</tspan></text>
          <text x="46" y="218" fill="${a}">→ <tspan fill="#fff">live in 4 regions</tspan></text>
        </g>
        <rect x="46" y="236" width="10" height="18" fill="${a}"/>
      </svg>`;
    if (type === 'notes') return `
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs><linearGradient id="cvn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#16324f"/><stop offset="1" stop-color="#0d1b2e"/></linearGradient></defs>
        <rect width="400" height="300" fill="url(#cvn)"/>
        <g transform="rotate(-7 200 150)"><rect x="92" y="62" width="200" height="190" rx="14" fill="#22476d"/></g>
        <g transform="rotate(4 200 150)"><rect x="104" y="58" width="200" height="190" rx="14" fill="#fffdf8"/>
          <rect x="126" y="86" width="110" height="12" rx="6" fill="#17324f"/>
          <rect x="126" y="116" width="156" height="8" rx="4" fill="#c9d3e0"/><rect x="126" y="134" width="140" height="8" rx="4" fill="#c9d3e0"/><rect x="126" y="152" width="150" height="8" rx="4" fill="#c9d3e0"/>
          <rect x="126" y="186" width="96" height="34" rx="17" fill="${a}"/>
          <path d="M150 203h48" stroke="#14161a" stroke-width="3" stroke-linecap="round"/>
        </g>
        <path d="M326 52l6 16 16 6-16 6-6 16-6-16-16-6 16-6z" fill="${a}"/>
        <path d="M70 214l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#fff" opacity=".8"/>
      </svg>`;
    return `
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="400" height="300" fill="#0f1a2e"/>
        <g stroke="#2a3d60" stroke-width="1">${[60, 110, 160, 210, 260].map(y => `<path d="M0 ${y}H400"/>`).join('')}${[50, 120, 190, 260, 330].map(x => `<path d="M${x} 0V300"/>`).join('')}</g>
        <path d="M0 236 60 204l50 16 62-74 58 28 64-78 106-34V300H0z" fill="${a}" opacity=".14"/>
        <path d="M0 236 60 204l50 16 62-74 58 28 64-78 106-34" fill="none" stroke="${a}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="294" cy="96" r="8" fill="#0f1a2e" stroke="${a}" stroke-width="4.5"/>
        <rect x="24" y="24" width="124" height="54" rx="10" fill="#1a2b4a"/>
        <rect x="38" y="38" width="46" height="7" rx="3.5" fill="#6f86b3"/><rect x="38" y="54" width="82" height="12" rx="6" fill="#fff"/>
        <rect x="244" y="126" width="92" height="34" rx="8" fill="#fff"/><rect x="256" y="138" width="46" height="10" rx="5" fill="#0f1a2e"/><circle cx="320" cy="143" r="5" fill="${a}"/>
        <g fill="#2f4775"><rect x="30" y="262" width="20" height="22" rx="3"/><rect x="58" y="252" width="20" height="32" rx="3"/><rect x="86" y="268" width="20" height="16" rx="3"/></g>
      </svg>`;
  }

  function stickerArt() {
    const st = (style, sp, r, svg, cls = '') => `<span class="sticker${cls ? ' ' + cls : ''}" data-sp="${sp}" data-r="${r}" style="${style}">${svg}</span>`;
    const o = `stroke="#fff" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"`;
    const i = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
    return [
      st('left:4%;top:90%', .05, -8, `<svg viewBox="0 0 100 80"><rect x="8" y="8" width="84" height="64" rx="10" fill="#fff" ${o}/><rect x="8" y="8" width="84" height="64" rx="10" fill="#fff6e2" ${i}/><path d="M8 26h84" ${i} fill="none"/><circle cx="20" cy="17" r="3" fill="${INK}"/><circle cx="30" cy="17" r="3" fill="${INK}"/><path d="M24 40l12 9-12 9M44 58h20" fill="none" ${i} stroke-width="4"/></svg>`),
      st('right:5%;top:89%', .06, 10, `<svg viewBox="0 0 100 90"><path d="M12 22q0-12 12-12h52q12 0 12 12v34l8 14q4 10-8 10H12q-12 0-8-10l8-14z" fill="#fff" ${o}/><path d="M4 70l8-14h76l8 14q4 10-8 10H12q-12 0-8-10z" fill="#c9d3e0" ${i}/><rect x="12" y="10" width="76" height="52" rx="12" fill="#fff" ${i}/><text x="50" y="45" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="700" font-size="22" fill="${INK}">esc</text></svg>`),
      st('left:6%;top:5%', .04, 6, `<svg viewBox="0 0 130 56"><rect x="6" y="8" width="118" height="40" rx="20" fill="#fff" ${o}/><rect x="6" y="8" width="118" height="40" rx="20" fill="#9be7c4" ${i}/><circle cx="27" cy="28" r="6" fill="#14804a" stroke="${INK}" stroke-width="2.5"/><text x="74" y="35" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="700" font-size="19" fill="${INK}">200 OK</text></svg>`, 'sticker--wide'),
      st('right:8%;top:5%', .05, -12, `<svg viewBox="0 0 90 90"><circle cx="45" cy="45" r="36" fill="#fff" ${o}/><circle cx="45" cy="45" r="36" fill="#ffcf3f" ${i}/><path d="M34 28v34M34 46q0-10 22-12" fill="none" ${i} stroke-width="4"/><circle cx="34" cy="26" r="6" fill="#fff" ${i}/><circle cx="34" cy="64" r="6" fill="#fff" ${i}/><circle cx="58" cy="34" r="6" fill="#fff" ${i}/></svg>`),
    ].join('');
  }

  /* =====================================================================
     2. Procedural clouds
     ===================================================================== */
  const hash = (x, y, s) => { const n = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453; return n - Math.floor(n); };
  function vnoise(x, y, s) {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    return lerp(lerp(hash(xi, yi, s), hash(xi + 1, yi, s), u), lerp(hash(xi, yi + 1, s), hash(xi + 1, yi + 1, s), u), v);
  }
  function fbm(x, y, s) {
    let a = .5, f = 1, t = 0, n = 0;
    for (let i = 0; i < 4; i++) { t += a * vnoise(x * f, y * f, s + i * 13); n += a; a *= .5; f *= 2; }
    return t / n;
  }
  const TONES = {
    day:   { tint: [255, 255, 255], shade: [190, 208, 232], a: 1 },
    gold:  { tint: [255, 250, 242], shade: [233, 190, 182], a: 1 },
    night: { tint: [112, 132, 168], shade: [44, 60, 96],    a: .8 },
  };
  const shapeCache = {}, cloudCache = {};
  function cloudShape(v) {
    if (shapeCache[v]) return shapeCache[v];
    const w = 360, h = 180, wispy = v === 2, seed = [3.1, 11.7, 23.4][v];
    const al = new Float32Array(w * h), sh = new Float32Array(w * h);
    const cy = wispy ? .56 : .66, ru = wispy ? .3 : .6, rd = wispy ? .28 : .3;
    const dens = (nx, ny) => {
      const dx = (nx - .5) / .5, dy = (ny - cy) / (ny < cy ? ru : rd);
      const m = 1 - (dx * dx + dy * dy);
      const n = fbm(nx * (wispy ? 2.6 : 5) + seed, ny * (wispy ? 7.5 : 3.4), seed);
      return [m * (wispy ? .5 : .85) + (n - .5) * (wispy ? 1.7 : 1.5), m];
    };
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const nx = x / w, ny = y / h;
      const [d, m] = dens(nx, ny), [du] = dens(nx, ny - .05);
      al[y * w + x] = smooth(ramp(d, .05, .5)) * smooth(ramp(m, 0, .34)) * (wispy ? .75 : 1);
      sh[y * w + x] = smooth(clamp(ny * .8 - .22 + (du - d) * 1.6, 0, 1)) * (wispy ? .45 : .8);
    }
    return (shapeCache[v] = { w, h, al, sh });
  }
  function cloudURL(v, tone) {
    const key = v + tone;
    if (cloudCache[key]) return cloudCache[key];
    const { w, h, al, sh } = cloudShape(v), T = TONES[tone];
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    const ctx = cv.getContext('2d'), img = ctx.createImageData(w, h);
    for (let p = 0, i = 0; p < w * h; p++, i += 4) {
      img.data[i] = lerp(T.tint[0], T.shade[0], sh[p]);
      img.data[i + 1] = lerp(T.tint[1], T.shade[1], sh[p]);
      img.data[i + 2] = lerp(T.tint[2], T.shade[2], sh[p]);
      img.data[i + 3] = al[p] * T.a * 255;
    }
    ctx.putImageData(img, 0, 0);
    return (cloudCache[key] = cv.toDataURL());
  }

  const CLOUDS = {
    hero:       [{ x: -14, y: 27, w: 50, v: 1, sp: .06, o: .92 }, { x: 62, y: 25, w: 54, v: 0, sp: .1, o: .9 }, { x: 24, y: 6, w: 44, v: 2, sp: .04, o: .8 }],
    heroFront:  [{ x: 6, y: 70, w: 76, v: 2, sp: .2, o: .75 }, { x: 58, y: 80, w: 52, v: 2, sp: .28, o: .6 }],
    about:      [{ x: -12, y: 50, w: 42, v: 0, sp: .24, o: 1 }, { x: 66, y: 8, w: 40, v: 2, sp: .1, o: .65 }],
    work:       [{ x: 70, y: 36, w: 40, v: 1, sp: .22, o: 1 }, { x: -16, y: 72, w: 40, v: 2, sp: .1, o: .7 }],
    experience: [{ x: -14, y: 9, w: 42, v: 1, sp: .2, o: 1, tone: 'gold' }, { x: 64, y: 46, w: 46, v: 0, sp: .28, o: .9, tone: 'gold' }, { x: 4, y: 80, w: 56, v: 2, sp: .12, o: .8, tone: 'gold' }],
    contact:    [{ x: 62, y: 20, w: 46, v: 0, sp: .1, o: .9, tone: 'night' }, { x: -14, y: 38, w: 50, v: 1, sp: .2, o: .8, tone: 'night' }, { x: 34, y: 54, w: 44, v: 2, sp: .15, o: .8, tone: 'night' }],
  };
  const cloudEls = [];
  function renderClouds() {
    $$('[data-clouds]').forEach(layer => {
      const section = layer.closest('section');
      (CLOUDS[layer.dataset.clouds] || []).forEach((c, i) => {
        const el = document.createElement('i');
        el.className = 'cloud';
        el.style.cssText = `left:${c.x}%;top:${c.y}%;width:max(${c.w}vw,${c.w * 5}px);opacity:${c.o};background-image:url(${cloudURL(c.v, c.tone || 'day')})`;
        layer.appendChild(el);
        cloudEls.push({ el, section, sp: c.sp, ph: i * 2.1 + c.x });
      });
    });
  }

  /* =====================================================================
     3. Split headlines into letters
     ===================================================================== */
  function splitChars(el) {
    let i = 0;
    el.setAttribute('aria-label', el.textContent.trim());
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(tok => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) { frag.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span'); w.className = 'w'; w.setAttribute('aria-hidden', 'true');
          [...tok].forEach(ch => {
            const c = document.createElement('span'); c.className = 'ch'; c.textContent = ch;
            c.style.cssText = `--i:${i++};--r:${rand(-34, 34).toFixed(1)}deg;--x:${rand(-.3, .3).toFixed(2)}em`;
            w.appendChild(c);
          });
          frag.appendChild(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && !n.classList.contains('nosplit')) walk(n);
    });
    walk(el);
  }

  /* =====================================================================
     4. Measurements
     ===================================================================== */
  let vw = 0, vh = 0, k = 1, mobile = false, seatY = 0, nameSize = 200;
  const M = {};
  const S = { y: 0, smooth: 0, vel: 0, t: 0, px: -9999, py: -9999 };
  let stops = [], rwords = [], letters = [], stickers = [], free = [];
  const route = { el: null, len: 0, table: [], nodes: [], top: 0, h: 0 };

  function fitName() {
    nameEl.style.setProperty('--name-size', '100px');
    const w = nameEl.offsetWidth || 1;
    const size = Math.min(100 * Math.min(vw * .86, 1560) / w, vh * .56);
    nameSize = size;
    nameEl.style.setProperty('--name-size', size.toFixed(1) + 'px');
    const heroH = hero.offsetHeight;
    seatY = vw <= 430
      ? Math.min(Math.max(heroH * .43, 260), heroH - 245)
      : Math.min(Math.max(heroH * .30 + size * .42 + 95 * k, heroH * .64), heroH - 135 * k - 22);
    hero.style.setProperty('--seat-y', seatY.toFixed(1) + 'px');
  }

  function measure() {
    vw = root.clientWidth; vh = window.innerHeight;
    k = clamp(Math.min(vh / 820, vw / 700), .5, 1.3);
    root.style.setProperty('--k', k.toFixed(4));
    mobile = vw < 860;
    fitName();

    const sy = window.scrollY;
    const box = el => { const r = el.getBoundingClientRect(); return { top: r.top + sy, h: r.height, left: r.left, w: r.width }; };
    M.hero = box(hero); M.about = box(about); M.work = box(work); M.exp = box(exp); M.contact = box(contact);
    M.body = box($('.about__body'));
    M.seat = { x: M.hero.left + M.hero.w * .5, y: M.hero.top + seatY };
    const lr = $('.landing').getBoundingClientRect();
    M.ground = { x: lr.left, y: lr.top + sy };
    M.max = Math.max(1, root.scrollHeight - vh);
    cloudEls.forEach(c => { c.box = box(c.section); });
    stickers.forEach(s => { s.box = M.about; });
    letters.forEach(l => { const r = l.el.getBoundingClientRect(); l.cx = r.left + r.width / 2 - l.x; l.cy = r.top + sy + r.height / 2 - l.y; });
    buildRoute(sy);
    buildWaypoints(sy);
  }

  function buildRoute(sy) {
    const el = route.el, r = el.getBoundingClientRect();
    const W = r.width, H = r.height;
    route.top = r.top + sy; route.h = H;
    const svg = $('.route__svg');
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    route.nodes = stops.map(st => { const n = $('.stop__node', st).getBoundingClientRect(); return { x: n.left + n.width / 2 - r.left, y: n.top + n.height / 2 - r.top }; });
    if (!route.nodes.length) return;
    const pts = [{ x: mobile ? route.nodes[0].x : W * .66, y: 0 }];
    route.nodes.forEach((n, i) => {
      pts.push(n);
      if (mobile) { const ny = route.nodes[i + 1] ? route.nodes[i + 1].y : H; pts.push({ x: n.x + (i % 2 ? -13 : 13), y: (n.y + ny) / 2 }); }
    });
    pts.push({ x: mobile ? route.nodes[0].x : W * .56, y: H + vh * .16 });
    let d = `M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i], my = (a.y + b.y) / 2;
      d += `C${a.x.toFixed(1)} ${my.toFixed(1)} ${b.x.toFixed(1)} ${my.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
    }
    const dots = $('.route__dots'), trail = $('.route__trail');
    dots.setAttribute('d', d); trail.setAttribute('d', d);
    route.len = dots.getTotalLength();
    trail.style.strokeDasharray = route.len;
    route.table = [];
    const N = 240; let maxY = -1e9;
    for (let i = 0; i <= N; i++) { const l = route.len * i / N, p = dots.getPointAtLength(l); maxY = Math.max(maxY, p.y); route.table.push({ l, x: p.x, y: maxY }); }
    route.dots = dots; route.trail = trail;
  }

  function buildWaypoints(sy) {
    const X = (d, m) => (mobile ? m : d) * vw;
    const list = [
      { s: M.about.top - vh * .45, x: X(.86, .82), y: vh * .44, r: -58 },
      { s: M.about.top + M.about.h * .5 - vh * .5, x: X(.905, .8), y: vh * (mobile ? .88 : .36), r: -28 },
      { s: M.work.top - vh * .12, x: X(.87, .84), y: vh * (mobile ? .17 : .24), r: 32 },
      { s: M.work.top + M.work.h - vh * 1.05, x: X(.9, .85), y: vh * (mobile ? .17 : .27), r: 78 },
      { s: M.exp.top - vh * .1, x: X(.8, .84), y: vh * .4, r: 128 },
    ];
    stops.forEach((st, i) => {
      const b = st.getBoundingClientRect(), c = b.top + sy + b.height / 2;
      const left = st.classList.contains('stop--left');
      list.push({ s: c - vh * .5, x: mobile ? vw * .87 : (left ? vw * .8 : vw * .17), y: vh * (.46 + (i % 2) * .06), r: 182 + i * 56 });
    });
    list.push({ s: Math.min(M.contact.top - vh * .5, M.max - vh * .35), x: X(.72, .76), y: vh * .36, r: 338 });
    for (let i = 1; i < list.length; i++) if (list[i].s < list[i - 1].s + 60) list[i].s = list[i - 1].s + 60;
    free = list;
  }

  /* =====================================================================
     5. The character
     ===================================================================== */
  const actor = {
    el: $('.actor'), body: $('.actor__body'), wind: $('.actor__wind'),
    sprites: {
      sit: $('.actor__sprite--sit'),
      glide: $('.actor__sprite--glide'),
      land: $('.actor__sprite--land'),
    },
    footY: 148,
    state: '', sprite: '',
    fx: null, fy: 0, landedAt: 0, wasSeated: true,
  };

  function setSprite(name) {
    if (actor.sprite === name) return;
    actor.sprite = name;
    Object.keys(actor.sprites).forEach(k => {
      if (actor.sprites[k]) actor.sprites[k].classList.toggle('is-active', k === name);
    });
  }

  function buildActor() {
    setSprite('sit');
  }

  /* The opening: a climb through cloud, the name slams in, and he drops into
     the chair. CSS runs the pictures (see "Opening sequence" in style.css);
     this keeps the altimeter, his pose and the landing in step with it. */
  const IN = { climb: 1, hit: 2.11, end: 3.4 };
  const intro = { on: false, landed: true, t0: 0, alt: 1, num: $('.intro__alt-num'), shown: -1 };
  function startIntro() {
    if (intro.on || !root.classList.contains('has-intro')) return;
    intro.on = true; intro.landed = false; intro.alt = 0; intro.t0 = performance.now();
    root.classList.add('intro-run');
  }
  function endIntro() {
    const was = intro.on;
    intro.on = false; intro.landed = true; intro.alt = 1;
    root.classList.remove('has-intro', 'intro-run');
    if (was) { requestAnimationFrame(() => measure()); setTimeout(() => root.classList.remove('intro-hit'), 1200); }
  }
  function introFrame(now) {
    if (!intro.on) return;
    const ti = (now - intro.t0) / 1000;
    intro.alt = 1 - (1 - clamp(ti / IN.climb, 0, 1)) ** 3;
    const big = Math.round(C.startAltitude * intro.alt / 10) * 10;
    if (big !== intro.shown) { intro.shown = big; intro.num.textContent = big.toLocaleString('en-US') + ' m'; }
    if (!intro.landed && ti >= IN.hit) {
      intro.landed = true;
      root.classList.add('intro-hit');
      // the letters take the shock: nearest ones jump the most
      letters.forEach(l => {
        const dx = l.cx - M.seat.x, dy = l.cy - M.seat.y, d = Math.hypot(dx, dy) || 1, f = clamp(1.25 - d / (nameSize * 2.2), .25, 1);
        l.vx += dx / d * 520 * f; l.vy -= 420 * f; l.vr += (dx > 0 ? 1 : -1) * 150 * f;
      });
    }
    if (ti >= IN.end) endIntro();
  }

  function actorFrame(t, dt) {
    if (!free.length) return;
    const s = S.smooth, sy = S.y;
    // free-fall position along the waypoints (Catmull-Rom)
    let fx, fy, fr;
    const n = free.length;
    if (s <= free[0].s) { fx = free[0].x; fy = free[0].y; fr = free[0].r; }
    else if (s >= free[n - 1].s) { fx = free[n - 1].x; fy = free[n - 1].y; fr = free[n - 1].r; }
    else {
      let i = 0; while (i < n - 2 && s >= free[i + 1].s) i++;
      const a = free[i], b = free[i + 1], p0 = free[i - 1] || a, p3 = free[i + 2] || b;
      const u = (s - a.s) / (b.s - a.s), u2 = u * u, u3 = u2 * u;
      const cr = key => .5 * (2 * a[key] + (-p0[key] + b[key]) * u + (2 * p0[key] - 5 * a[key] + 4 * b[key] - p3[key]) * u2 + (-p0[key] + 3 * a[key] - 3 * b[key] + p3[key]) * u3);
      fx = cr('x'); fy = cr('y'); fr = lerp(a.r, b.r, smooth(u));
    }
    const wSeat = 1 - smooth(ramp(s, 0, free[0].s));
    const gT = ramp(s, free[n - 1].s, M.max), wG = gT * gT;
    const air = (1 - wSeat) * (1 - wG);
    const speed = clamp(Math.abs(S.vel) / 60, 0, 1);

    if (!REDUCED) {
      fx += Math.sin(t * .9) * 11 * k; fy += Math.cos(t * 1.25) * 9 * k;
      fr += Math.sin(t * .7) * 7 + clamp(S.vel * .05, -16, 16);
    }
    if (actor.fx === null) { actor.fx = fx; actor.fy = fy; }
    const f = 1 - Math.exp(-dt * 7);
    actor.fx = lerp(actor.fx, fx, f); actor.fy = lerp(actor.fy, fy, f);

    const fallScale = mobile ? .5 : .56, landScale = mobile ? .56 : .62;
    const sc = k * lerp(lerp(fallScale, 1, wSeat), landScale, wG);
    let x = lerp(actor.fx, M.seat.x, wSeat), y = lerp(actor.fy, M.seat.y - sy, wSeat);
    x = lerp(x, M.ground.x, wG); y = lerp(y, M.ground.y - sy - actor.footY * sc, wG);
    const r = lerp(lerp(fr, 0, wSeat), 0, wG);

    // state
    let state;
    if (wSeat > .965) state = 'sit';
    else if (gT >= .985) {
      if (!actor.landedAt) { actor.landedAt = t; document.body.classList.add('is-landed'); }
      state = t - actor.landedAt < .3 ? 'squat' : 'cheer';
    } else state = gT > .6 ? 'brace' : 'fall';
    if (gT < .97 && actor.landedAt) { actor.landedAt = 0; document.body.classList.remove('is-landed'); }
    const dropping = intro.on && !intro.landed;
    if (dropping && state === 'sit') state = 'fall';
    if (state !== actor.state) { actor.state = state; actor.el.dataset.state = state; }
    const seated = wSeat > .9;
    if (seated !== actor.wasSeated) { actor.wasSeated = seated; document.body.classList.toggle('chair-empty', !seated); }

    // Swap the 3 cohesive Nano Banana 2D sticker sprites along the scroll path
    if (state === 'sit' && !dropping) {
      setSprite('sit');
    } else if (state === 'squat' || state === 'cheer') {
      setSprite('land');
    } else {
      setSprite('glide');
    }

    actor.el.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)`;
    actor.body.style.transform = `rotate(${(r * 0.2).toFixed(2)}deg) scale(${(sc * 0.9).toFixed(4)})`;
    actor.wind.style.transform = `scale(${(sc / k).toFixed(3)})`;
    actor.wind.style.setProperty('--wind', dropping ? '1' : (air * clamp(.3 + speed, 0, 1)).toFixed(3));
    landingEl.style.setProperty('--g', wG.toFixed(3));
  }

  /* =====================================================================
     6. Scroll-linked scenery
     ===================================================================== */
  const sky = { day: $('.sky__layer--day'), gold: $('.sky__layer--gold'), night: $('.sky__layer--night'), sun: $('.sky__sun'), stars: $('.sky__stars') };
  const altEl = $('.alt'), altVal = $('.alt__val'), landingEl = $('.landing');
  const planeEl = $('.route__plane');
  const navLinks = $$('[data-nav]');
  let lastAlt = -1, lastNav = '', night = false;

  function sceneryFrame(t) {
    const s = S.smooth;
    // sky: morning -> day -> golden hour -> night
    const dayW = ramp(s, M.about.top - vh, M.about.top - vh * .2);
    const goldW = ramp(s, M.exp.top - vh * .9, M.exp.top - vh * .05);
    const nightW = smooth(ramp(s, M.contact.top - vh * 1.05, M.contact.top - vh * .38));
    sky.day.style.opacity = dayW.toFixed(3);
    sky.gold.style.opacity = goldW.toFixed(3);
    sky.night.style.opacity = nightW.toFixed(3);
    sky.stars.style.opacity = (nightW * nightW).toFixed(3);
    const p = clamp(s / M.max, 0, 1);
    sky.sun.style.transform = `translate3d(0,${(8 + p * 88).toFixed(2)}vh,0) scale(${(1 + goldW * .35).toFixed(3)})`;
    sky.sun.style.opacity = (1 - nightW).toFixed(3);
    if ((nightW > .55) !== night) { night = nightW > .55; document.body.classList.toggle('is-night', night); }

    // altimeter
    const pa = 1 - (1 - p) * intro.alt;
    const alt = Math.round(C.startAltitude * (1 - pa) / 5) * 5;
    if (alt !== lastAlt) { lastAlt = alt; altVal.textContent = alt.toLocaleString('en-US') + ' m'; }
    altEl.style.setProperty('--p', pa.toFixed(4));

    // clouds
    if (!REDUCED) for (const c of cloudEls) {
      const rel = c.box.top + c.box.h * .5 - S.y - vh * .5;
      if (rel < -vh * 1.6 - c.box.h * .5 || rel > vh * 1.6 + c.box.h * .5) continue;
      c.el.style.transform = `translate3d(${(Math.sin(t * .07 + c.ph) * 26).toFixed(1)}px,${(-rel * c.sp).toFixed(1)}px,0)`;
    }

    // stickers
    if (!REDUCED) for (const st of stickers) {
      const rel = st.box.top + st.box.h * .5 - S.y - vh * .5;
      st.el.style.transform = `translate3d(0,${(-rel * st.sp).toFixed(1)}px,0) rotate(${(st.r + rel * .012 + Math.sin(t * .8 + st.r) * 3).toFixed(2)}deg)`;
    }

    // about paragraph reads itself as you scroll
    const top = M.body.top - S.y;
    const pr = ramp(top, vh * .82, vh * .3 - M.body.h * .4);
    const N = rwords.length;
    rwords.forEach((w, i) => {
      const o = REDUCED ? 1 : .2 + .8 * clamp((pr * (N + 7) - i) / 7, 0, 1);
      if (Math.abs(o - w.o) > .01) { w.o = o; w.el.style.opacity = o.toFixed(2); }
    });

    // flight path
    if (route.len) {
      const ty = clamp(S.y + vh * .6 - route.top, 0, route.table[route.table.length - 1].y);
      const tb = route.table; let lo = 0, hi = tb.length - 1;
      while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (tb[mid].y < ty) lo = mid; else hi = mid; }
      const a = tb[lo], b = tb[hi], u = b.y > a.y ? clamp((ty - a.y) / (b.y - a.y), 0, 1) : 0;
      const l = lerp(a.l, b.l, u);
      const pt = route.dots.getPointAtLength(l), p2 = route.dots.getPointAtLength(Math.min(route.len, l + 6));
      const ang = Math.atan2(p2.y - pt.y, p2.x - pt.x) / D2R;
      planeEl.style.transform = `translate3d(${pt.x.toFixed(1)}px,${pt.y.toFixed(1)}px,0) rotate(${ang.toFixed(1)}deg)`;
      planeEl.style.opacity = ramp(ty, 0, 40).toFixed(2);
      route.trail.style.strokeDashoffset = (route.len - l).toFixed(1);
      stops.forEach((st, i) => {
        const on = REDUCED || pt.y >= route.nodes[i].y - 6;
        if (on !== st._on) { st._on = on; st.classList.toggle('is-on', on); }
      });
    }

    // nav highlight
    const mid = S.y + vh * .5;
    const cur = mid >= M.contact.top ? 'contact' : mid >= M.exp.top ? 'experience' : mid >= M.work.top ? 'work' : mid >= M.about.top ? 'about' : '';
    if (cur !== lastNav) { lastNav = cur; navLinks.forEach(a => a.classList.toggle('is-active', a.dataset.nav === cur)); }
  }

  /* hero letters lean away from the cursor and drift apart as you leave */
  function lettersFrame(dt) {
    if (REDUCED || S.y > M.hero.h) return;
    const size = nameSize, R = size * .85, steps = Math.max(1, Math.ceil(dt * 90)), h = dt / steps;
    letters.forEach((l, i) => {
      let tx = 0, ty = -S.y * (.05 + (i % 3) * .05), tr = S.y * .014 * (i % 2 ? 1 : -1);
      const dx = l.cx - S.px, dy = (l.cy - S.y) - S.py, d = Math.hypot(dx, dy);
      if (d < R && d > 0) { const f = (1 - d / R) ** 2; tx += dx / d * f * size * .13; ty += dy / d * f * size * .13; tr += (dx > 0 ? 1 : -1) * f * 7; }
      for (let n = 0; n < steps; n++) {
        l.vx += ((tx - l.x) * 130 - l.vx * 13) * h; l.x += l.vx * h;
        l.vy += ((ty - l.y) * 130 - l.vy * 13) * h; l.y += l.vy * h;
        l.vr += ((tr - l.r) * 130 - l.vr * 13) * h; l.r += l.vr * h;
      }
      l.el.style.transform = `translate3d(${l.x.toFixed(2)}px,${l.y.toFixed(2)}px,0) rotate(${l.r.toFixed(2)}deg)`;
    });
  }

  /* =====================================================================
     7. Footer mini-game: jump the brackets
     ===================================================================== */
  function initGame() {
    const wrap = $('.game'), cv = $('.game__canvas'), ctx = cv.getContext('2d');
    const scoreEl = $('.foot__score'), bestEl = $('.foot__best'), hint = $('.game__hint');
    const ch = C.character;
    const PAL = { h: '#e8eef8', s: ch.skin, k: INK, o: ch.hoodie, c: lum(ch.pants) < .42 ? mix(ch.pants, '#ffffff', .5) : ch.pants, w: '#ffffff' };
    const TOP = ['...hhhhh...', '..hhhhhhh..', '..hsssssh..', '..sksssks..', '...sssss...', '..ooooooo..', '.ooooooooo.', '.ooooooooo.', '.sooooooos.', '..ooooooo..', '..ccccccc..'];
    const LEGS = [['..ccc.ccc..', '.cc.....cc.', '.ww.....ww.'], ['...ccccc...', '...cc.cc...', '...ww.ww...']];
    const PX = 3, SW = 11 * PX, SH = 14 * PX, GLYPHS = ['{}', '[]', '<>', '()', '/>', '=>'];
    let W = 0, H = 104, dpr = 1;
    const g = { mode: 'demo', y: 0, vy: 0, obs: [], next: 260, score: 0, best: 0, deadAt: 0, dist: 0 };
    try { g.best = +localStorage.getItem('portfolio-best') || 0; } catch (e) { /* private mode */ }
    bestEl.textContent = 'Best ' + g.best;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight || 104;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    }
    function start() { g.mode = 'play'; g.obs = []; g.next = 320; g.score = 0; g.y = 0; g.vy = 0; wrap.classList.add('is-playing'); }
    function jump() {
      if (g.mode === 'demo') start();
      else if (g.mode === 'over') { if (performance.now() - g.deadAt > 350) start(); return; }
      if (g.y === 0) g.vy = -480;
    }
    function frame(dt) {
      if (!W) resize();
      const ground = H - 16, px = Math.min(56, W * .1);
      const speed = g.mode === 'demo' ? 170 : 250 + Math.min(g.score, 500) * .45;
      if (g.mode !== 'over') {
        g.vy += 1750 * dt; g.y += g.vy * dt; if (g.y > 0) { g.y = 0; g.vy = 0; }
        g.dist += speed * dt; g.next -= speed * dt;
        if (g.next <= 0) {
          const txt = GLYPHS[(Math.random() * GLYPHS.length) | 0];
          g.obs.push({ x: W + 20, txt, w: 25 });
          g.next = rand(300, 620);
        }
        g.obs.forEach(o => { o.x -= speed * dt; });
        g.obs = g.obs.filter(o => o.x > -60);
        if (g.mode === 'play') g.score += dt * 10;
        const near = g.obs.find(o => o.x + o.w > px);
        if (g.mode === 'demo' && near && near.x - (px + SW) < speed * .2 && g.y === 0) g.vy = -480;
        if (g.mode === 'play') for (const o of g.obs) {
          if (o.x < px + SW - 8 && o.x + o.w > px + 8 && g.y > -19) {
            g.mode = 'over'; g.deadAt = performance.now();
            if (g.score > g.best) { g.best = Math.floor(g.score); try { localStorage.setItem('portfolio-best', g.best); } catch (e) { /* ignore */ } }
            hint.textContent = 'Tripped on a bracket. Press space or tap to retry';
            wrap.classList.remove('is-playing');
          }
        }
      }
      // draw
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(223,232,247,.28)'; ctx.fillRect(0, ground, W, 1.5);
      ctx.fillStyle = 'rgba(223,232,247,.35)';
      for (let x = -(g.dist % 46); x < W; x += 46) ctx.fillRect(x, ground + 5, 7, 1.5);
      ctx.fillStyle = '#fff'; ctx.font = '700 21px "JetBrains Mono", ui-monospace, monospace'; ctx.textBaseline = 'alphabetic';
      g.obs.forEach(o => ctx.fillText(o.txt, o.x, ground - 3));
      const rows = TOP.concat(LEGS[g.y < 0 ? 0 : (Math.floor(g.dist / 14) % 2)]);
      const oy = ground - SH + g.y;
      if (g.mode === 'over' && Math.floor((performance.now() - g.deadAt) / 90) % 2 === 0 && performance.now() - g.deadAt < 540) { /* blink */ }
      else rows.forEach((row, ry) => { for (let rx = 0; rx < row.length; rx++) { const c = row[rx]; if (c === '.') continue; ctx.fillStyle = PAL[c]; ctx.fillRect(px + rx * PX, oy + ry * PX, PX, PX); } });
      scoreEl.textContent = g.mode === 'demo' ? '0' : Math.floor(g.score);
      bestEl.textContent = 'Best ' + g.best;
    }
    const visible = () => { const r = wrap.getBoundingClientRect(); return r.top < vh - 30 && r.bottom > 0; };
    cv.addEventListener('pointerdown', e => { e.preventDefault(); jump(); });
    $('.foot__jump').addEventListener('click', jump);
    window.addEventListener('keydown', e => {
      if (e.code !== 'Space' && e.code !== 'ArrowUp') return;
      const tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'a' || tag === 'button' || tag === 'input' || tag === 'textarea') return;
      if (!visible()) return;
      e.preventDefault(); jump();
    });
    return { frame, resize, visible };
  }

  /* =====================================================================
     8. Boot
     ===================================================================== */
  renderContent();
  renderClouds();
  buildActor();
  $$('[data-split]').forEach(splitChars);

  route.el = $('.route');
  stops = $$('.stop');
  rwords = $$('.rw').map(el => ({ el, o: -1 }));
  letters = $$('.hl').map(el => ({ el, x: 0, y: 0, r: 0, vx: 0, vy: 0, vr: 0, cx: 0, cy: 0 }));
  stickers = $$('.sticker').map(el => ({ el, sp: +el.dataset.sp, r: +el.dataset.r, box: null }));
  const game = initGame();

  // reveal on view
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add('is-in');
    if (en.target.parentElement.classList.contains('contact__head')) en.target.parentElement.classList.add('is-in');
    io.unobserve(en.target);
  }), { threshold: .3 });
  $$('[data-split]').forEach(el => io.observe(el));
  const cardsIO = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { $$('.card', en.target).forEach(c => c.classList.add('is-in')); cardsIO.disconnect(); }
  }), { threshold: .12 });
  cardsIO.observe($('.cards'));

  // cards tilt toward the cursor
  if (matchMedia('(hover: hover)').matches && !REDUCED) $$('.card').forEach(card => {
    const inner = $('.card__inner', card);
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      inner.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * 12).toFixed(2) + 'deg');
      inner.style.setProperty('--rx', (((e.clientY - r.top) / r.height - .5) * -10).toFixed(2) + 'deg');
    });
    card.addEventListener('pointerleave', () => { inner.style.setProperty('--ry', '0deg'); inner.style.setProperty('--rx', '0deg'); });
  });

  // copy the email address
  const copyBtn = $('.contact__copy');
  if (copyBtn) copyBtn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(C.contact.email); copyBtn.textContent = 'Copied'; }
    catch (e) { copyBtn.textContent = 'Press Ctrl/Cmd + C'; }
    setTimeout(() => { copyBtn.textContent = 'Copy address'; }, 1800);
  });

  window.addEventListener('pointermove', e => { S.px = e.clientX; S.py = e.clientY; }, { passive: true });
  document.addEventListener('pointerleave', () => { S.px = S.py = -9999; });

  let measureQueued = false;
  const queueMeasure = () => { if (measureQueued) return; measureQueued = true; requestAnimationFrame(() => { measureQueued = false; measure(); game.resize(); }); };
  window.addEventListener('resize', queueMeasure);
  window.addEventListener('load', queueMeasure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(queueMeasure);
  if ('ResizeObserver' in window) new ResizeObserver(queueMeasure).observe(document.body);

  measure();

  if (window.scrollY > 40) endIntro();
  else {
    const go = () => requestAnimationFrame(() => { measure(); startIntro(); });
    const fonts = document.fonts && document.fonts.load ? document.fonts.load('900 1em Archivo').catch(() => {}) : Promise.resolve();
    Promise.race([fonts, new Promise(r => setTimeout(r, 1500))]).then(go);
    const skip = e => { if (e.type !== 'keydown' || /^(Arrow|Page|End|Home| |Tab)/.test(e.key)) endIntro(); };
    ['wheel', 'touchmove', 'keydown'].forEach(n => window.addEventListener(n, skip, { passive: true }));
  }
  S.y = S.smooth = window.scrollY;

  let last = performance.now();
  function tick(now) {
    const real = Math.min((now - last) / 1000, .25), dt = real; last = now;
    S.t += dt;
    S.y = window.scrollY;
    const prev = S.smooth;
    S.smooth = REDUCED ? S.y : lerp(S.smooth, S.y, 1 - Math.exp(-real * 9));
    if (Math.abs(S.y - S.smooth) < .2) S.smooth = S.y;
    S.vel = real > 0 ? (S.smooth - prev) / real / 16 : 0;
    introFrame(now);
    sceneryFrame(S.t);
    lettersFrame(dt);
    actorFrame(S.t, dt);
    if (game.visible()) game.frame(Math.min(dt, .05));
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
