(function () {
  const S = window.SITE, W = S.works, P = W.filter(w => w.type !== 'clip'), CL = W.filter(w => w.type === 'clip'), app = document.getElementById('app');
  const ASSET = 'https://lyf-film-assets.figma.site/';
  const img = k => `${ASSET}img/${k}.webp`;
  const VID = 'https://rhyme-clasp-67296764.figma.site/vid/', BGV = ['silent', 'azor', 'max-in-space', 'sony-fx3', 'oakley-plantaris'];
  const mvBg = (p, i) => { const r = p.ratio || 16/9, vert = r < 1, src = `${VID}${p.slug}_bg.mp4`, v = c => `<video class="${c}" muted loop playsinline preload="none" data-src="${src}"></video>`; return `<div class="bg mv ${vert ? 'vert' : ''} ${i === 0 ? 'on' : ''}" data-r="${r.toFixed(2)}">${vert ? v('blur') : ''}${v('fg')}</div>`; };
  const VR = {}; P.forEach(p => { const m = (p.video || '').match(/vimeo\.com\/(\d+)/); if (m && p.ratio) VR[m[1]] = p.ratio; });
  const vid = u => (u || '').match(/vimeo\.com\/(\d+)/)?.[1];
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  let timer = null, base = null; // base = 'landing' | 'work' | 'about'

  const socials = () => [['Behance', S.links.behance, '<span class="bi">Bē</span>'], ['Instagram', S.links.instagram, '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1" fill="currentColor" stroke="none"/></svg>'], ['Vimeo', S.links.vimeo, '<span class="bi">▶</span>']].filter(x => x[1]).map(([n, u, ic]) => `<a class="sicon" href="${u}" target="_blank" rel="noopener" aria-label="${n}" title="${n}">${ic}</a>`).join('');
  const menu = active => `
  <div class="menu" id="menu">
    <div class="top"><a class="brand" href="#/">${S.name}</a><button class="menuBtn" data-close>CLOSE</button></div>
    <div class="big"><a href="#/work" class="${active === 'work' ? 'on' : ''}">Work</a><a href="#/about" class="${active === 'about' ? 'on' : ''}">About</a><a href="#/about">Contact</a></div>
    <div class="ps"><span class="mono ac">Work</span>${P.map(p => `<a href="#/work/${p.slug}">${esc(p.title)}</a>`).join('')}</div>
    <div class="ft">${S.email}<br>${socials()}</div>
  </div>`;

  /* ---------- Landing ---------- */
  function landing() {
    const P = (S.home || []).map(s => W.find(w => w.slug === s)).filter(Boolean).map(w => w.type === 'clip' ? { key: w.slug, title: w.title, mp4: `${ASSET}vid/${w.slug}.mp4`, bgv: `${ASSET}vid/${w.slug}_bg.mp4` } : w);
    app.innerHTML = `
    <section class="landing page lv" id="top"><div class="stick">
      ${P.map((p, i) => !p.mp4 && BGV.includes(p.slug) ? mvBg(p, i) : (p.mp4 || p.bgmp4) ? `<div class="bg mp ${i === 0 ? 'on' : ''}"><video muted loop playsinline autoplay preload="auto" src="${p.mp4 || p.bgmp4}"></video></div>` : `${(() => { const id = vid(p.video), r = VR[id] || 16/9, vert = r < 1, src = `https://player.vimeo.com/video/${id}?background=1&autoplay=1&loop=1&muted=1&dnt=1`;
        return `<div class="bg ${vert ? 'vert' : ''} ${p.bgGray ? 'gray' : ''} ${i === 0 ? 'on' : ''}">${id ? (vert ? `<iframe class="blur" data-r="${r}" data-src="${src}" allow="autoplay" title=""></iframe><iframe class="fg" data-r="${r}" data-fit="contain" data-src="${src}" allow="autoplay" title=""></iframe>` : `<iframe data-r="${r}" data-src="${src}" allow="autoplay" title=""></iframe>`) : ''}</div>`; })()}`).join('')}
      <div class="vign"></div>
      <i class="cn tl"></i><i class="cn tr"></i><i class="cn bl"></i><i class="cn br"></i>
      <div class="top"><a class="brand" href="#/">Lyf</a>
        <nav class="nav"><a href="#/work">WORK</a><a href="#/about">ABOUT</a><a href="#/about">CONTACT</a></nav>
        <button class="menuBtn" data-open>MENU</button></div>
      <div class="list">${P.map((p, i) => `<a href="${p.mp4 ? 'javascript:void 0' : '#/work/' + p.slug}" ${p.mp4 ? `data-clip="${p.mp4}"` : ''} data-i="${i}" class="${i === 0 ? 'on' : ''}">${esc(p.title)}</a>`).join('')}
        <a class="all" href="#/work">VIEW ALL WORKS →</a></div>
      <div class="tag"><h2>3D motion &amp; cinematic artist.</h2><p class="mono">Seoul — Character · Lookdev · Previz · 3D × AI</p></div>
      <div class="foot"><div class="l"><a href="mailto:${S.email}">CONTACT</a>${S.links.behance ? `<a href="${S.links.behance}" target="_blank">BEHANCE</a>` : ''}${S.links.instagram ? `<a href="${S.links.instagram}" target="_blank">INSTAGRAM</a>` : ''}</div>
        <div class="progress">${P.map((_, i) => `<i class="${i === 0 ? 'on' : ''}"></i>`).join('')}</div>
        <div>© MINSUNG JI / 2026</div></div>
      <a class="scrollcue" href="#/work"><span>SCROLL</span><i></i></a>
    </div></section>${workSection()}${menu('')}`;
    observe();
    const bgs = [...app.querySelectorAll('.lv .bg')], links = [...app.querySelectorAll('.list a[data-i]')], dots = [...app.querySelectorAll('.progress i')];
    const frames = bgs.map(b => [...b.querySelectorAll('iframe')]), all = frames.flat();
    const post = (f, m) => f && f.contentWindow && f.contentWindow.postMessage(JSON.stringify(m), '*');
    const fit = () => all.forEach(f => { const v = f.parentNode, rr = +f.dataset.r, tr = v.clientWidth / v.clientHeight; if (f.dataset.fit === 'contain' && rr < tr) { if (rr > tr) { f.style.width = '100%'; f.style.height = (tr / rr * 100) + '%'; } else { f.style.height = '100%'; f.style.width = (rr / tr * 100) + '%'; } return; } if (rr > tr) { f.style.height = '100%'; f.style.width = (rr / tr * 100) + '%'; } else { f.style.width = '100%'; f.style.height = (tr / rr * 100) + '%'; } });
    fit(); addEventListener('resize', fit);
    all.forEach(f => f.addEventListener('load', () => { post(f, { method: 'addEventListener', value: 'playing' }); post(f, { method: 'addEventListener', value: 'timeupdate' }); }));
    addEventListener('message', e => { let h; try { h = new URL(e.origin).hostname; } catch (_) { return; } if (!/vimeo\.com$/.test(h)) return; let d; try { d = JSON.parse(e.data); } catch (_) { return; } if (d.event !== 'playing' && d.event !== 'timeupdate') return; const f = all.find(f => f.contentWindow === e.source); if (f) f.parentNode.classList.add('live'); });
    let started = false; const startFrames = () => { if (started) return; started = true; all.forEach(f => { if (f.dataset.src && !f.getAttribute('src')) f.src = f.dataset.src; }); };
    bgs.forEach(b => { const v = b.querySelector('video'); if (v) v.addEventListener('playing', () => { b.classList.add('live'); setTimeout(startFrames, 800); }); });
    bgs[0] && bgs[0].querySelectorAll('iframe').forEach(f => { if (f.dataset.src) f.src = f.dataset.src; });
    setTimeout(startFrames, 2500);
    links.forEach(l => l.dataset.clip && l.addEventListener('click', e => { e.preventDefault(); openVid(l.dataset.clip); }));
    const mvOn = b => { if (!b || !b.classList.contains('mv')) return; const vs = [...b.querySelectorAll('video')]; vs.forEach(v => { if (!v.getAttribute('src')) { v.src = v.dataset.src; v.preload = 'auto'; } }); const go = () => { const bf = vs[0].buffered, m = bf.length ? bf.end(bf.length - 1) - 2 : 0; const t = m > 1 ? Math.random() * m : 0; vs.forEach(v => { try { v.currentTime = t; } catch (_) {} v.play().catch(() => {}); }); }; vs[0].readyState >= 1 ? go() : vs[0].addEventListener('loadedmetadata', go, { once: true }); };
    const mvOff = b => b && b.classList.contains('mv') && b.querySelectorAll('video').forEach(v => v.pause());
    mvOn(bgs[0]); if (bgs[0]) { const v0 = bgs[0].querySelector('video'); v0 && v0.addEventListener('playing', () => { const n = bgs[1]; n && n.classList.contains('mv') && n.querySelectorAll('video').forEach(v => { if (!v.getAttribute('src')) { v.src = v.dataset.src; v.preload = 'auto'; } }); }, { once: true }); }
    let cur = 0;
    const set = i => { if (cur !== i) mvOff(bgs[cur]); cur = i; mvOn(bgs[i]); { const nb = bgs[(i + 1) % bgs.length]; nb && nb.classList.contains('mv') && nb.querySelectorAll('video').forEach(v => { if (!v.getAttribute('src')) { v.src = v.dataset.src; v.preload = 'auto'; } }); } frames[i].forEach(f => { post(f, { method: 'setCurrentTime', value: 0 }); post(f, { method: 'play' }); }); const mv = bgs[i].classList.contains('mv') ? null : bgs[i].querySelector('video'); if (mv) { mv.currentTime = 0; mv.play().catch(() => {}); } bgs.forEach((b, j) => b.classList.toggle('on', j === i)); links.forEach((l, j) => l.classList.toggle('on', j === i)); dots.forEach((d, j) => d.classList.toggle('on', j === i)); };
    const restart = () => { clearInterval(timer); timer = setInterval(() => set((cur + 1) % P.length), 5000); };
    links.forEach(l => l.addEventListener('mouseenter', () => { set(+l.dataset.i); restart(); }));
    restart();
    const workEl = document.getElementById('work'), hero = app.querySelector('.lv'), stick = hero.querySelector('.stick'), list = hero.querySelector('.list'), tag = hero.querySelector('.tag'), cue = hero.querySelector('.scrollcue'), foot = hero.querySelector('.foot');
    const onScroll = () => {
      if (!document.body.contains(hero)) return removeEventListener('scroll', onScroll);
      const p = Math.min(1, Math.max(0, scrollY / (innerHeight * 0.6))), e = 1 - Math.pow(1 - p, 3);
      list.style.transform = `translateY(${-60 * e}px)`; list.style.opacity = 1 - e * 1.4;
      tag.style.opacity = Math.max(0, (p - 0.3) / 0.7); tag.style.transform = `translateY(${(1 - e) * 40}px)`;
      cue.style.opacity = foot.style.opacity = 1 - p * 2; const q = Math.min(1, scrollY / innerHeight); const q2 = Math.min(1, Math.max(0, (scrollY - innerHeight * 0.02) / (innerHeight * 0.5))), e2 = q2 * q2 * (3 - 2 * q2); stick.style.transform = ''; stick.style.opacity = 1 - e2; stick.style.borderRadius = ''; const hid = scrollY > innerHeight * 1.1; if (hid !== stick._hid) { stick._hid = hid; stick.style.visibility = hid ? 'hidden' : ''; stick.querySelectorAll('video').forEach(v => hid ? v.pause() : (v.closest('.on') && v.play().catch(() => {}))); }
      build(scrollY);
    };
    function build(y) {
      const cl = v => Math.min(1, Math.max(0, v)), ez = k => 1 - Math.pow(1 - k, 4), h = innerHeight;
      const p = cl((y - (workEl.offsetTop - h * (innerWidth < 820 ? 1.02 : 0.78))) / (h * 0.8));
      workEl.classList.remove('leave'); workEl.classList.toggle('arrive', p > 0);
      const side = [...workEl.querySelectorAll('.side > *')], fil = workEl.querySelector('.filters'), grid = workEl.querySelector('.grid');
      const cards = [...workEl.querySelectorAll('.card.reveal:not(.off)')], cols = grid ? getComputedStyle(grid).gridTemplateColumns.split(' ').length : 1;
      const set = (el, d, dy) => { const e = ez(cl((p - d) / 0.42)); el.style.transition = 'none'; el.style.opacity = e; el.style.transform = `translate3d(0,${(1 - e) * dy}px,0)`; return e; };
      if (p >= 1) { side.concat(cards, fil ? [fil] : []).forEach(el => ['opacity', 'transform', 'transition'].forEach(k => el.style.removeProperty(k))); cards.forEach(c => { c.classList.add('in'); const th = c.querySelector('.th'), im = th && th.querySelector('img'); if (th) th.style.removeProperty('clip-path'); if (im) ['transform', 'filter', 'transition'].forEach(k => im.style.removeProperty(k)); c.querySelectorAll('.t, .s').forEach(x => ['opacity', 'transform', 'transition'].forEach(k => x.style.removeProperty(k))); }); return; }
      side.forEach((s, i) => set(s, i * 0.035, 28));
      if (fil) set(fil, 0.12, 24);
      cards.forEach((c, i) => { c.classList.add('in'); c.style.transition = 'none'; c.style.opacity = 1; c.style.transform = 'none';
        const d = 0.12 + Math.floor(i / cols) * 0.14 + (i % cols) * 0.06, e = ez(cl((p - d) / 0.45)), l = ez(cl((p - d - 0.04) / 0.44)), k = ez(cl((p - d - 0.12) / 0.36));
        const th = c.querySelector('.th'), im = th && th.querySelector('img');
        if (th) th.style.clipPath = `inset(${(1 - e) * 100}% 0 0 0)`;
        if (im) { im.style.transition = 'none'; im.style.transform = `translateY(${(1 - e) * 18}%) scale(${1.3 - 0.3 * e})`; im.style.filter = `grayscale(${1 - l}) brightness(${0.08 + 0.92 * l}) blur(${(1 - l) * 10}px)`; }
        c.querySelectorAll('.t, .s').forEach(x => { x.style.transition = 'none'; x.style.opacity = k; x.style.transform = `translateY(${(1 - k) * 22}px)`; }); });
    }
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
    let snapping = false;
    const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const glide = (to) => { const y0 = scrollY, y1 = to === undefined ? workEl.offsetTop : to, d = 1400, t0 = performance.now(); if (window.__lenis) { window.__lenis.scrollTo(y1, { duration: 1.8 }); return; } snapping = true;
      (function f(now) { const t = Math.min(1, (now - t0) / d); scrollTo(0, y0 + (y1 - y0) * ease(t)); if (t < 1) requestAnimationFrame(f); else setTimeout(() => snapping = false, 200); })(t0); };
    hero.querySelector('.scrollcue').addEventListener('click', e => { e.preventDefault(); glide(); });
    hero.querySelector('.all').addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); if (!snapping) glide(); history.replaceState(null, '', '#/work'); seo(null, '/work'); });
  }

  /* ---------- Shell (work / about) ---------- */
  const shell = (inner, page, embedded, cur) => `
  <div class="mbar"><a class="logo" href="#/">Lyf</a><button class="menuBtn" data-open>MENU</button></div>
  <div class="shell page">
    <aside class="side">
      <a class="logo" href="#/">Lyf</a>
      <a class="h" href="#/work">WORK</a>
      ${P.map(p => `<a class="p ${cur === p.slug ? 'on' : ''}" href="#/work/${p.slug}">${esc(p.title)}</a>`).join('')}
      ${cur === 'lab' ? `<a class="p lablink on" href="#/lab">Interaction Lab ✦</a>` : ''}
      <div class="gap"></div>
      <a class="p ${page === 'about' ? 'on' : ''}" href="#/about">About</a><a class="p" href="#/about">Contact</a>
      <div class="gap"></div><div class="soc">${socials()}</div>
    </aside>
    <main class="main">${inner}</main>
  </div>${embedded ? '' : menu(page)}`;

  function filters() {
    return `<div class="filters mono">${[['all', 'ALL'], ['cinematic', 'CINEMATIC'], ['product', 'PRODUCT'], ['character', 'CHARACTER'], ['motion', 'MOTION'], ['ai', 'AI']].map(([k, n], i) => `<button type="button" data-f="${k}" class="${i ? '' : 'on'}">${n}</button>`).join('')}</div>`;
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('.filters button'); if (!b) return;
    const f = b.dataset.f, wrap = b.parentElement.parentElement, cards = [...wrap.querySelectorAll('.grid .card')]; let k = 0;
    wrap.querySelectorAll('.filters button').forEach(x => x.classList.toggle('on', x === b));
    cards.forEach(c => { const ok = f === 'all' || (c.dataset.tags || '').split(' ').includes(f); c.style.transition = 'none'; c.classList.remove('in'); c.classList.toggle('off', !ok); if (ok) c.style.setProperty('--i', k++); });
    void wrap.offsetWidth; cards.forEach(c => c.style.transition = '');
    setTimeout(() => cards.filter(c => !c.classList.contains('off')).forEach(c => c.classList.add('in')), 30);
  });
  function workSection() {
    return `<div id="work">${shell(`${filters()}<div class="grid">${P.map((p, i) => `
      <a class="card reveal" style="--i:${i}" data-tags="${(p.tags || []).join(' ')}" href="#/work/${p.slug}"><div class="th"><img src="${img(p.thumb)}" alt="${esc(p.title)}" loading="lazy"></div>
      <div class="t">${esc(p.title)}</div><div class="s">${esc(p.sub)}</div></a>`).join('')}${CL.map(c => ({ ...c, key: c.slug })).map((c, j) => `
      <a class="card reveal clip" style="--i:${P.length + j}" data-tags="${(c.tags || []).join(' ')}" href="javascript:void 0" data-clip="${ASSET}vid/${c.key}.mp4"><div class="th"><img src="${img('c_' + c.key)}" alt="${esc(c.title)}" loading="lazy"><video muted loop playsinline preload="none" src="${ASSET}vid/${c.key}.mp4"></video><span class="cbadge mono">▶ PLAY</span></div>
      <div class="t">${esc(c.title)}</div><div class="s">${esc(c.sub)}</div></a>`).join('')}</div>`, 'work', true)}</div>`;
  }
  function work() {
    app.innerHTML = shell(`${filters()}<div class="grid">${P.map((p, i) => `
      <a class="card reveal" style="--i:${i}" data-tags="${(p.tags || []).join(' ')}" href="#/work/${p.slug}"><div class="th"><img src="${img(p.thumb)}" alt="${esc(p.title)}" loading="lazy"></div>
      <div class="t">${esc(p.title)}</div><div class="s">${esc(p.sub)}</div></a>`).join('')}${CL.map(c => ({ ...c, key: c.slug })).map((c, j) => `
      <a class="card reveal clip" style="--i:${P.length + j}" data-tags="${(c.tags || []).join(' ')}" href="javascript:void 0" data-clip="${ASSET}vid/${c.key}.mp4"><div class="th"><img src="${img('c_' + c.key)}" alt="${esc(c.title)}" loading="lazy"><video muted loop playsinline preload="none" src="${ASSET}vid/${c.key}.mp4"></video><span class="cbadge mono">▶ PLAY</span></div>
      <div class="t">${esc(c.title)}</div><div class="s">${esc(c.sub)}</div></a>`).join('')}</div>`, 'work');
    observe();
  }
  function about() {
    app.innerHTML = shell(`<div class="about">
      <div class="mono ac">About</div>
      <h1>Minsung Ji · 3D Motion Artist</h1>
      <p class="kr">3D 단편, 제품 필름, 캐릭터 작업을 합니다.<br>기획과 콘티부터 렌더, 컴포지팅까지 직접 진행하며, 필요한 컷에는 AI를 함께 활용합니다.</p>
      <div class="list">
        <div class="it"><span class="mono">2026</span><span>Pwnisher Challenge — TOP 100</span></div>
        <div class="it"><span class="mono">TOOLS</span><span>Cinema 4D · Redshift · Octane · ZBrush · Substance · After Effects · ComfyUI</span></div>
      </div>
      <div><div class="mono">Contact</div><a class="mail" href="mailto:${S.email}">${S.email}</a><button type="button" class="copy mono" data-copy="${S.email}">COPY</button><div class="kr" style="margin-top:10px">${socials()}</div></div>
    </div>`, 'about');
    observe();
  }
  document.addEventListener('click', e => { const b = e.target.closest('.copy'); if (!b) return; const done = () => { b.textContent = 'COPIED'; setTimeout(() => b.textContent = 'COPY', 1500); }; (navigator.clipboard ? navigator.clipboard.writeText(b.dataset.copy) : Promise.reject()).then(done).catch(() => { const i = document.createElement('input'); i.value = b.dataset.copy; document.body.appendChild(i); i.select(); document.execCommand('copy'); i.remove(); done(); }); });

  /* ---------- Behance-style project viewer ---------- */
  function cell(k, ratio, shape) { return `<div class="cell ${shape || ''}" style="aspect-ratio:${ratio}"><img src="${img(k)}" alt="" loading="lazy"></div>`; }
  function modules(b) {
    let h = '';
    if (b.label) h += `<div class="module sub">${esc(b.label)}</div>`;
    if (b.k === 'row') {
      const shape = b.round ? 'round' : b.capsule ? 'capsule' : '';
      const n = b.items.length, pad = shape || n >= 4, [rw, rh] = String(b.ratio).split('/').map(Number), wide = n === 1 || rw / rh > 1.3;
      h += `<div class="module img ${pad ? 'pad' : ''} ${wide ? 'wide' : ''}" style="grid-template-columns:repeat(${n},1fr)">${b.items.map(([k, c]) => `<div class="fig">${cell(k, b.ratio, shape)}${c ? `<div class="mcap">${esc(c.replace('\n', ' — '))}</div>` : ''}</div>`).join('')}</div>`;
      if (b.items.some(([, c]) => c)) h += `<div class="module caps" style="grid-template-columns:repeat(${n},1fr)">${b.items.map(([, c]) => { if (!c) return '<div></div>'; const [a, d] = c.split('\n'); return d !== undefined ? `<div><div class="c1">${esc(a)}</div><div class="c2 kr">${esc(d)}</div></div>` : `<div class="c0">${esc(a)}</div>`; }).join('')}</div>`;
      return h;
    }
    if (b.k === 'cols') return h + `<div class="module info"><div class="cols">${b.items.map(([a, t]) => `<div><div class="mono">${esc(a)}</div><div class="kr">${esc(t)}</div></div>`).join('')}</div></div>`;
    if (b.k === 'parts') return h + `<div class="module info"><div class="parts">${b.groups.map(([g, its]) => `<div><div class="mono ac" style="margin-bottom:12px">${g}</div>${its.map(([a, t]) => `<div class="it"><b>${a}</b><span class="kr">${esc(t)}</span></div>`).join('')}</div>`).join('')}</div></div>`;
    if (b.k === 'feature') return h + `<div class="module img">${cell(b.img, '16/9')}</div><div class="module text" style="padding-top:40px"><div class="mono">${b.label}</div><h2 style="font-size:24px">${esc(b.title)}</h2><p class="kr" style="text-align:left">${esc(b.text)}</p></div>`;
    if (b.k === 'refList') return `<div class="module info"><div class="ref"><div class="im">${cell(b.img, '1/1')}</div><div>${b.items.map(([a, t]) => `<div class="it"><span class="mono ac">${a}</span><span class="kr">${t}</span></div>`).join('')}</div></div></div>`;
    if (b.k === 'stats') return h + `<div class="module info"><div class="stats">${b.items.map(([n, l]) => `<div><b class="${/^AI/.test(l) ? 'ac' : ''}">${n}</b><span class="mono">${l}</span></div>`).join('')}</div></div>`;
    return h;
  }
  function embed(u) {
    const m = u.match(/vimeo\.com\/(\d+)/); if (m) return `https://player.vimeo.com/video/${m[1]}?autoplay=1&quality=2k&title=0&byline=0&portrait=0&badge=0&dnt=1`;
    const y = u.match(/(?:youtu\.be\/|v=)([\w-]{11})/); if (y) return `https://www.youtube.com/embed/${y[1]}?autoplay=1`;
    return u;
  }
  function detail(slug) {
    const i = P.findIndex(p => p.slug === slug); if (i < 0) { location.hash = '#/work'; return; }
    const p = P[i], prev = P[(i - 1 + P.length) % P.length], next = P[(i + 1) % P.length];
    const film = `<div class="film ${p.vbg ? 'vert' : ''}" style="aspect-ratio:${p.heroRatio}">${p.vbg ? `<img class="blur" src="${img(p.vbg)}" alt=""><img class="fg" src="${img(p.vbg)}" alt="${esc(p.title)}">` : `<img src="${img(p.hero)}" alt="${esc(p.title)}">`}${p.film ? `<div class="ov" data-video="${p.video || ''}" data-mp4="${p.mp4 || ''}"><div class="play"></div><span class="mono" style="color:#f5f5f2">${p.film}</span></div>` : ''}</div>`;
    const intro = `<div class="intro"><h1>${esc(p.title)}</h1><div class="sub">${esc(p.sub)}</div>
      <div class="meta">${p.info.map(([a, b]) => `<div><div class="mono">${a}</div><div class="kr">${esc(b)}</div></div>`).join('')}</div>
      ${(p.behance||(p.extra&&p.extra.length))?`<div class="links">${p.behance?`<a href="${p.behance}" target="_blank" rel="noopener">View on Behance ↗</a>`:''}${(p.extra||[]).map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${n} ↗</a>`).join('')}</div>`:''}</div>`;
    const body = p.sections.map(s => `<div class="module text"><div class="mono">${esc(s.label)}</div><h2>${esc(s.title)}</h2>${s.body ? `<p class="kr">${esc(s.body)}</p>` : ''}</div>${s.blocks.map(modules).join('')}`).join('');
    const end = `<div class="endnav">
      <a href="#/work/${prev.slug}"><span class="mono">← Previous</span><div class="im"><img src="${img(prev.thumb)}" alt="" loading="lazy"></div><h3>${esc(prev.title)}</h3></a>
      <a href="#/work/${next.slug}"><span class="mono">Next →</span><div class="im"><img src="${img(next.thumb)}" alt="" loading="lazy"></div><h3>${esc(next.title)}</h3></a></div>`;
    app.innerHTML = shell(`<article class="sheet detail" data-prev="${prev.slug}" data-next="${next.slug}">${film}${intro}${body}${end}</article>`, 'work', false, p.slug);
    window.scrollTo(0, 0);
    const ov = app.querySelector('.film .ov');
    if (ov) ov.addEventListener('click', () => { if (ov.dataset.mp4) { ov.parentElement.insertAdjacentHTML('beforeend', `<video class="mp4" src="${ov.dataset.mp4}" controls autoplay playsinline preload="auto"></video>`); ov.remove(); return; } const u = ov.dataset.video; if (!u) return; const fm = ov.parentElement, r = VR[vid(u)]; fm.insertAdjacentHTML('beforeend', `<iframe src="${embed(u)}" allow="autoplay; fullscreen" allowfullscreen></iframe>`); if (r && r < 1.5) { fm.classList.add('vert','playing'); const f = fm.lastElementChild; f.style.width = (r / (fm.clientWidth / fm.clientHeight) * 100) + '%'; f.style.left = '50%'; f.style.transform = 'translateX(-50%)'; } ov.remove(); });
  }


  /* ---------- Interaction Lab ---------- */
  function lab() {
    const sec = (n, t, d, inner) => `<section class="lx reveal"><div class="lx-h"><span class="mono">${n}</span><h2>${t}</h2><p class="kr">${d}</p></div>${inner}</section>`;
    const wiper = (a, b, r, la, lb) => `<div class="wipe" style="aspect-ratio:${r}"><img src="${img(b)}" alt=""><div class="wtop"><img src="${img(a)}" alt=""></div><div class="wbar"><i></i></div><span class="wl">${la}</span><span class="wr">${lb}</span></div>`;
    app.innerHTML = shell(`<article class="lab">
      <header class="lab-h"><span class="mono">Test page</span><h1>INTERACTION LAB</h1><p class="sub">상세 페이지에 넣을 수 있는 인터랙션 디자인 테스트</p></header>
      ${sec('01', 'Before / After Wiper', '가운데 바를 좌우로 드래그하세요. 클레이 → 최종 렌더, 3D 원본 → 컴포지팅 비교에 사용.',
        `<div class="two">${wiper('h_c1_body', 'h_c3_final', '782/1160', 'BODY', 'FINAL')}${wiper('sy_c1', 'sy_f1', '1203/870', 'CLAY', 'RENDER')}</div>`)}
      ${sec('02', 'Hover Swap', '이미지 위에 마우스를 올리면 다른 단계 이미지로 전환됩니다. 와이어 → 렌더에 적합.',
        `<div class="three">${[['sy_c2','sy_f2'],['sy_c3','sy_f3'],['sy_c4','sy_f4']].map(([a,b])=>`<div class="hswap"><img src="${img(a)}" alt=""><img class="b" src="${img(b)}" alt=""></div>`).join('')}</div>`)}
      ${sec('03', 'Drag Scrub Sequence', '이미지 위에서 좌우로 드래그하면 프레임이 넘어갑니다. 턴테이블 / 제작 과정에 사용.',
        `<div class="scrub" data-frames="h_c1_body,h_c2_cloth,h_c3_final"><img src="${img('h_c1_body')}" alt=""><div class="sbar"><i></i></div><span class="mono">← DRAG →</span></div>`)}
      ${sec('04', 'Ambient Video Loop', 'GIF 대신 무음 자동재생 루프 영상. 스크롤해서 보이면 재생됩니다.',
        `<div class="loop"><iframe data-src="https://player.vimeo.com/video/1244675606?background=1&autoplay=1&loop=1&muted=1&dnt=1" allow="autoplay; fullscreen"></iframe></div>`)}
      ${sec('05', 'Parallax', '스크롤에 따라 이미지가 프레임 안에서 천천히 움직입니다.',
        `<div class="para"><img src="${img('s012_126')}" alt=""></div>`)}
      ${sec('06', 'Horizontal Drag Gallery', '스타일프레임을 옆으로 드래그(또는 가로 스크롤)해서 넘겨봅니다.',
        `<div class="hgal">${['az_s1','az_s2','az_s3','az_s4','az_s5','az_l1','az_l2','az_l3'].map(k=>`<img src="${img(k)}" alt="" draggable="false">`).join('')}</div>`)}
      ${sec('07', '3D Tilt Card', '마우스 위치에 따라 카드가 기울어집니다.',
        `<div class="tiltw"><div class="tilt"><img src="${img('s032_310')}" alt=""></div></div>`)}
      ${sec('08', 'Lightbox', '이미지를 클릭하면 크게 열리고 ← → 키로 넘겨봅니다.',
        `<div class="three lb">${['vo_l1','vo_l2','vo_l3','vo_l4','vo_l5','vo_l6'].map(k=>`<img src="${img(k)}" alt="" data-lb>`).join('')}</div>`)}
      ${sec('09', 'Scroll Reveal', '지금 이 페이지의 각 섹션처럼 화면에 들어올 때 서서히 떠오릅니다. (전체 사이트 적용 중)', '')}
    </article>`, 'lab', false, 'lab');
    window.scrollTo(0, 0); observe();
    // wiper
    app.querySelectorAll('.wipe').forEach(w => {
      const set = x => { const r = w.getBoundingClientRect(); const p = Math.max(0, Math.min(1, (x - r.left) / r.width)) * 100; w.style.setProperty('--p', p + '%'); };
      let on = false;
      w.addEventListener('pointerdown', e => { on = true; w.setPointerCapture(e.pointerId); set(e.clientX); });
      w.addEventListener('pointermove', e => { if (on) set(e.clientX); });
      w.addEventListener('pointerup', () => on = false);
    });
    // scrub
    app.querySelectorAll('.scrub').forEach(s => {
      const fr = s.dataset.frames.split(','), im = s.querySelector('img'), bar = s.querySelector('.sbar i');
      fr.forEach(k => { const i = new Image(); i.src = img(k); });
      let on = false;
      const set = x => { const r = s.getBoundingClientRect(); const t = Math.max(0, Math.min(.999, (x - r.left) / r.width)); im.src = img(fr[Math.floor(t * fr.length)]); bar.style.width = (t * 100) + '%'; };
      s.addEventListener('pointerdown', e => { on = true; s.setPointerCapture(e.pointerId); set(e.clientX); });
      s.addEventListener('pointermove', e => { if (on || e.pointerType === 'mouse') set(e.clientX); });
      s.addEventListener('pointerup', () => on = false);
    });
    // loop video lazy
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const f = e.target; f.src = f.dataset.src; io.unobserve(f); } }));
    app.querySelectorAll('.loop iframe').forEach(f => io.observe(f));
    // parallax
    const pr = app.querySelector('.para img');
    const onScroll = () => { if (!document.body.contains(pr)) return window.removeEventListener('scroll', onScroll); const r = pr.parentElement.getBoundingClientRect(); const t = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; pr.style.transform = `translateY(${t * -80}px) scale(1.25)`; };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    // drag gallery
    const g = app.querySelector('.hgal'); let gx = null, sl = 0;
    g.addEventListener('pointerdown', e => { gx = e.clientX; sl = g.scrollLeft; g.setPointerCapture(e.pointerId); g.classList.add('drag'); });
    g.addEventListener('pointermove', e => { if (gx !== null) g.scrollLeft = sl - (e.clientX - gx); });
    g.addEventListener('pointerup', () => { gx = null; g.classList.remove('drag'); });
    // tilt
    const tw = app.querySelector('.tiltw'), tc = tw.querySelector('.tilt');
    tw.addEventListener('pointermove', e => { const r = tw.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; tc.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 18}deg)`; });
    tw.addEventListener('pointerleave', () => tc.style.transform = '');
    // lightbox
    const lbs = [...app.querySelectorAll('[data-lb]')];
    lbs.forEach((im, i) => im.addEventListener('click', () => openLb(lbs.map(x => x.src), i)));
  }
  function openLb(list, i) {
    const o = document.createElement('div'); o.className = 'lbox';
    const show = () => o.innerHTML = `<img src="${list[i]}" alt=""><span class="mono">${i + 1} / ${list.length}</span>`;
    show(); document.body.appendChild(o);
    const key = e => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') { i = (i + 1) % list.length; show(); } if (e.key === 'ArrowLeft') { i = (i - 1 + list.length) % list.length; show(); } };
    const close = () => { o.remove(); document.removeEventListener('keydown', key, true); };
    o.addEventListener('click', close); document.addEventListener('keydown', key, true);
  }

  function openVid(src) {
    const o = document.createElement('div'); o.className = 'lbox vbox';
    o.innerHTML = `<video src="${src}" controls autoplay playsinline></video><span class="mono">ESC · CLOSE</span>`;
    document.body.appendChild(o);
    const close = () => { o.remove(); document.removeEventListener('keydown', key, true); };
    const key = e => { if (e.key === 'Escape') close(); };
    o.addEventListener('click', e => { if (e.target === o) close(); }); document.addEventListener('keydown', key, true);
  }

  function jump(id, smooth) {
    const el = document.getElementById(id); if (!el) return;
    const y = id === 'top' ? 0 : el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: y, behavior: smooth ? 'smooth' : 'auto' });
  }
  function hoverPlay() {
    app.querySelectorAll('.card').forEach(c => {
      const p = P.find(x => c.getAttribute('href') === '#/work/' + x.slug); const m = p && p.video && p.video.match(/vimeo\.com\/(\d+)/); if (!m) { const src = p && (p.bgmp4 || p.mp4); if (!src) return; const th = c.querySelector('.th'); th.insertAdjacentHTML('beforeend', `<video class="hm" muted loop playsinline preload="none" src="${src}"></video>`); const v = th.querySelector('video.hm'); let t2;
        c.addEventListener('mouseenter', () => { t2 = setTimeout(() => v.play().then(() => c.classList.add('vp')).catch(() => {}), 120); });
        c.addEventListener('mouseleave', () => { clearTimeout(t2); v.pause(); c.classList.remove('vp'); });
        return; }
      const th = c.querySelector('.th'); th.classList.add('hv'); let t;
      c.addEventListener('mouseenter', () => { t = setTimeout(() => { if (th.querySelector('iframe')) return; th.insertAdjacentHTML('beforeend', `<iframe src="https://player.vimeo.com/video/${m[1]}?background=1&autoplay=1&loop=1&muted=1&dnt=1" allow="autoplay"></iframe>`); const f = th.querySelector('iframe'); const vr = VR[m[1]] || 16/9, tr = th.clientWidth / th.clientHeight; if (vr < 1) { th.classList.add('vplay'); f.style.height = '100%'; f.style.width = (vr / tr * 100) + '%'; } else if (vr > tr) { f.style.height = '100%'; f.style.width = (vr / tr * 100) + '%'; } else { f.style.width = '100%'; f.style.height = (tr / vr * 100) + '%'; } f.addEventListener('load', () => setTimeout(() => f.classList.add('on'), 400)); }, 150); });
      c.addEventListener('mouseleave', () => { clearTimeout(t); th.classList.remove('vplay'); th.querySelector('iframe')?.remove(); });
    });
  }
  function observe() {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -5% 0px' });
    app.querySelectorAll('.reveal').forEach(el => io.observe(el)); hoverPlay();
    app.querySelectorAll('.card.clip').forEach(a => { const v = a.querySelector('video');
      a.addEventListener('mouseenter', () => { v.play().then(() => a.classList.add('vp')).catch(() => {}); });
      a.addEventListener('mouseleave', () => { v.pause(); a.classList.remove('vp'); });
      a.addEventListener('click', e => { e.preventDefault(); openVid(a.dataset.clip); }); });
  }

  /* ---------- Router ---------- */
  function seo(p, h) {
    const N = 'Minsung Ji — 3D Motion & Cinematic Artist', D = '서울 기반 3D 모션 · 시네마틱 아티스트 지민성의 포트폴리오. 3D 단편, 제품 필름, 캐릭터 작업.';
    const t = p ? `${p.title} — Minsung Ji` : h === '/about' ? 'About — Minsung Ji' : h === '/work' ? 'Work — Minsung Ji' : N;
    document.title = t;
    const set = (sel, v) => { const e = document.querySelector(sel); if (e) e.setAttribute('content', v); };
    set('meta[name=description]', p ? `${p.title} · ${p.sub}` : D);
    const path = h || '/'; let tries = 0; (function gc() { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path, title: t }); else if (tries++ < 20) setTimeout(gc, 500); })();
  }
  function route() {
    const h = location.hash.replace(/^#/, '') || '/';
    const m = h.match(/^\/work\/(.+)$/);
    seo(m ? P.find(p => p.slug === m[1]) : null, h);
    clearInterval(timer);
    if (m) { base = 'detail'; detail(m[1]); return; }
    if (h === '/lab') { base = 'lab'; lab(); return; }
    const target = h === '/about' ? 'about' : 'home';
    if (target === base) { if (target === 'home') jump(h === '/work' ? 'work' : 'top', true); return; }
    base = target;
    if (target === 'about') { about(); window.scrollTo(0, 0); return; }
    landing();
    if (h === '/work') jump('work', false); else window.scrollTo(0, 0);
  }
  document.addEventListener('click', e => {
    const same = e.target.closest('a[href="#/work"], a[href="#/"]');
    if (same && same.getAttribute('href') === (location.hash || '#/') && base === 'home') { e.preventDefault(); jump(same.getAttribute('href') === '#/work' ? 'work' : 'top', true); }
    if (e.target.closest('[data-open]')) document.getElementById('menu')?.classList.add('open');
    if (e.target.closest('[data-close]') || e.target.closest('.menu a')) document.getElementById('menu')?.classList.remove('open');
  });
  document.addEventListener('keydown', e => {
    const d = app.querySelector('.detail'); if (!d) return;
    if (e.key === 'Escape') location.hash = '#/work';
    if (e.key === 'ArrowRight') location.hash = '#/work/' + d.dataset.next;
    if (e.key === 'ArrowLeft') location.hash = '#/work/' + d.dataset.prev;
  });
  if (false) { // custom cursor removed
    const c = document.createElement('div'); c.className = 'cur'; c.innerHTML = '<i></i>'; document.body.appendChild(c);
    let x = -100, y = -100, cx = x, cy = y;
    addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; c.classList.toggle('hov', !!e.target.closest('a,button,.card,[data-lb],.film .ov')); });
    (function tick() { cx += (x - cx) * .2; cy += (y - cy) * .2; c.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(tick); })();
  }
  window.addEventListener('hashchange', route);
  route();
})();
