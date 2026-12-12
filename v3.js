/* v3 상세페이지 (SILENT) — data.js · app.js 를 건드리지 않고 덧씌우는 확장 파일.
   1) app.js 보다 먼저 실행되어 SILENT 데이터를 v3 구조로 교체
   2) 상세페이지가 그려지면 v3 레이아웃으로 바꾸고 인터랙션 연결 */
(function () {
  const S = window.SITE; if (!S) return;
  const V3 = {
      slug: 'silent', v3: true, tags: ['cinematic'], type: 'film', ratio: 426/180, title: 'SILENT', sub: '3D Cinematic Short Film · 2026', kind: 'Short Film',
      thumb: 't_silent', bg: 'bg_silent', hero: 's012_126', heroRatio: '2.39/1', film: 'WATCH FILM · 1:12', video: 'https://vimeo.com/1244675606',
      desc: '멈추지 않는 전쟁과 혐오 끝에 고요해진 2055년의 세계. 폐허와 거대한 시설, 깨어나는 존재, 그리고 행성 규모의 결말을 하나의 시선으로 담은 3D 시네마틱 단편.',
      info: [['RUNTIME', '1:12 · 2.39:1 · 24fps'], ['TOOLS', 'Cinema 4D · Octane · Redshift\nZBrush · Marvelous · Substance\nEmberGen · After Effects · Premiere']],
      /* v3 상세: 항목 키가 'v:이름' 이면 vid/이름.mp4 무음 루프(화면에 보일 때 재생), 아니면 img/키.webp 정지 이미지 */
      sections: [
        { title: 'OVERVIEW.', head: 'A World That Stopped Trusting', blocks: [
          { k: 'cols', items: [['INTENT', '전쟁과 혐오가 멈추지 않는다면 세계는 어디에 닿을까. 그 끝의 선택은 한 사람의 광기가 아니라 우리가 만든 세계의 결과라는 질문.'], ['WORLD', '2055년, 전쟁은 일상이 되고 갈등은 데이터로만 기록된다. 누구도 서로를 믿지 않는, 스스로 멈출 수 없는 사회.'], ['STORY', '전쟁과 혐오 말고는 알지 못한 채 자란 주인공. 세계가 멈추지 않는다는 걸 깨닫고, 되돌릴 수 없는 선택을 한다.']] },
          { k: 'loops', ratio: '2.37/1', items: [['s009_092', 'full'], ['s010_106', 'half'], ['s010_108', 'half'], ['s009_098', 'full'], ['s012_126', 'full'], ['s010_110', 'half'], ['s010_112', 'half'], ['s009_104', 'full'], ['s005_024', 'full']] }] },
        { title: 'CHARACTER & ASSET.', body: '캐릭터 디자인부터 텍스처링, 주요 에셋 모델링까지 직접 제작했습니다.', blocks: [
          { k: 'stage', label: 'BODY SCULPT · CLOTH · FINAL', ratio: '1040/620', items: [['h_c1_body', 'BODY SCULPT'], ['h_c2_cloth', 'CLOTH'], ['h_c3_final', 'FINAL']] },
          { k: 'pair', label: 'ZBRUSH · FACE DETAIL', items: [['h_f1_front', '16/9'], ['h_f2_34', '16/9']] },
          { k: 'grid', label: 'TEXTURE · CAPE / ARMOR / SKIN (SUBSTANCE)', cols: 3, ratio: '2/3', items: ['h_t1_cape', 'h_t2_armor', 'h_t3_skin'] },
          { k: 'carousel', label: 'ASSET · 기계 팔 / 마스크 / 커넥터 / 인젝터 / 바이러스 키트 / 런처', items: [['h_a1', '기계 팔'], ['h_a2', '마스크'], ['h_a3', '커넥터'], ['h_a4', '인젝터'], ['h_a5', '바이러스 키트'], ['h_a6', '런처']] }] },
        { title: 'POST PROCESSING', body: 'FX 합성 위주의 장면을 와이퍼와 레이어 브레이크다운으로 보여줍니다. 렌더 위에 빛 · 대기 · 불꽃 · 연기 같은 요소를 한 겹씩 쌓아 최종 컷을 완성했습니다.', blocks: [
          { k: 'grid', label: 'VFX BREAKDOWN · 시뮬 · 클레이 · 렌더 → 최종', cols: 1, loop: true, ratio: '2.37/1', items: ['s009_092', 's009_098', 's009_104'] },
          { k: 'grid', cols: 2, loop: true, ratio: '2.37/1', items: ['s009_096', 's009_102'] }] },
        { title: 'AI PIPELINE.', body: '3D로 비효율적인 컷은 AI로 만들고, 컴포지팅으로 3D 컷과 톤을 맞춰 하나의 영상으로 이었습니다.', blocks: [
          { k: 'grid', label: '3D MAIN 22  ·  3D INSERT 14  ·  AI INSERT 7', cols: 2, loop: true, ratio: '2.37/1', items: ['s010_106', 's010_108', 's010_110', 's010_112', 's010_114', 's010_116'] }] },
        { title: 'STYLE FRAME.', body: '영상 흐름 순서대로 정리한 최종 스틸.', blocks: [
          { k: 'grid', label: 'FINAL STILLS', cols: 3, ratio: '2.37/1', items: ['s009_092', 's009_098', 's012_126', 's005_024', 's009_104', 's010_116'] }] }
      ]
    };
  const i0 = S.works.findIndex(w => w.slug === V3.slug); if (i0 >= 0) S.works[i0] = V3;
  const ASSET = 'https://lyf-film-assets.figma.site/';
  const img = k => `${ASSET}img/${k}.webp`;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function openLb(list, i) {
    const o = document.createElement('div'); o.className = 'lbox';
    const show = () => o.innerHTML = `<img src="${list[i]}" alt=""><span class="mono">${i + 1} / ${list.length}</span>`;
    show(); document.body.appendChild(o);
    const key = e => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') { i = (i + 1) % list.length; show(); } if (e.key === 'ArrowLeft') { i = (i - 1 + list.length) % list.length; show(); } };
    const close = () => { o.remove(); document.removeEventListener('keydown', key, true); };
    o.addEventListener('click', close); document.addEventListener('keydown', key, true);
  }
  let app;
  /* ---------- v3 detail (WWIP header + seamless stack) ---------- */
  function v3media(k, cls) {
    if (!k) return `<div class="v3c empty ${cls || ''}"></div>`;
    if (k.startsWith('v:')) return `<div class="v3c ${cls || ''}"><video data-src="${ASSET}vid/${k.slice(2)}.mp4" muted loop playsinline preload="none"></video></div>`;
    return `<div class="v3c ${cls || ''}"><img src="${img(k)}" alt="" loading="lazy" data-lb></div>`;
  }
  function v3block(b) {
    let h = b.label ? `<div class="v3lab mono">${esc(b.label)}</div>` : '';
    const r = b.ratio || '2.37/1';
    if (b.k === 'loops') return h + `<div class="v3grid two">${b.items.map(([k, sz]) => `<div class="${sz === 'half' ? 'h' : 'f'}" style="aspect-ratio:${r}">${v3media(k, 'loop')}</div>`).join('')}</div>`;
    if (b.k === 'grid') return h + `<div class="v3grid" style="grid-template-columns:repeat(${b.cols || 2},1fr)">${b.items.map(k => `<div style="aspect-ratio:${r}">${v3media(k, b.loop ? 'loop' : '')}</div>`).join('')}</div>`;
    if (b.k === 'pair') return h + `<div class="v3pair">${b.items.map(([k, rr]) => { const [a, c] = rr.split('/').map(Number); return `<div style="flex:${a / c};aspect-ratio:${rr}">${v3media(k)}</div>`; }).join('')}</div>`;
    if (b.k === 'stage') return h + `<div class="v3stage" data-frames="${b.items.map(i => i[0]).join(',')}"><div class="vw" style="--r:${r}">${b.items.map(([k], i) => `<img src="${img(k)}" alt="" class="${i === b.items.length - 1 ? 'on' : ''}" data-lb>`).join('')}</div><div class="tabs">${b.items.map(([, l], i) => `<button class="mono ${i === b.items.length - 1 ? 'on' : ''}" data-i="${i}"><i></i>${String(i + 1).padStart(2, '0')}&nbsp;&nbsp;${esc(l)}</button>`).join('')}</div></div>`;
    if (b.k === 'carousel') return h + `<div class="v3car"><div class="trk">${b.items.map(([k, n]) => `<figure class="tl"><div class="tc">${v3media(k)}<figcaption class="kr">${esc(n)}</figcaption></div></figure>`).join('')}</div><div class="ctl"><div class="pg"><i></i></div><span class="mono cnt">01 / ${String(b.items.length).padStart(2, '0')}</span><button class="pv" aria-label="prev">‹</button><button class="nx" aria-label="next">›</button></div></div>`;
    if (b.k === 'cols') return h + `<div class="v3cols">${b.items.map(([a, t]) => `<div><div class="mono">${esc(a)}</div><div class="kr">${esc(t)}</div></div>`).join('')}</div>`;
    return h;
  }
  function v3html(p, prev, next, film) {
    const secs = p.sections.map((s, i) => `<section class="v3sec"><div class="no mono">${String(i + 1).padStart(2, '0')}</div><h2>${esc(s.title)}</h2>${s.head ? `<h3>${esc(s.head)}</h3>` : ''}${s.body ? `<p class="kr intro">${esc(s.body)}</p>` : ''}${s.blocks.map(v3block).join('')}</section>`).join('');
    return `<article class="detail v3" data-prev="${prev.slug}" data-next="${next.slug}">
      <header class="v3head"><div class="cat mono">${esc(p.sub)}</div><h1>${esc(p.title)}</h1></header>
      ${film}
      <div class="v3info"><p class="kr">${esc(p.desc || '')}</p><div class="cr">${p.info.map(([a, b]) => `<div><div class="mono">${a}</div><div class="kr">${esc(b)}</div></div>`).join('')}</div></div>
      <div class="v3pp mono">PROJECT / PROCESS</div>
      ${secs}
      <nav class="v3end"><a href="#/work/${prev.slug}"><span class="mono">← Previous</span><div class="im"><img src="${img(prev.thumb)}" alt="" loading="lazy"></div><h4>${esc(prev.title)}</h4></a><a href="#/work/${next.slug}"><span class="mono">Next →</span><div class="im"><img src="${img(next.thumb)}" alt="" loading="lazy"></div><h4>${esc(next.title)}</h4></a></nav>
    </article>`;
  }
  function v3init() {
    const root = app.querySelector('.v3'); if (!root) return;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, touch = matchMedia('(hover: none)').matches;
    // reveal
    const ro = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    root.querySelectorAll('.v3sec > *, .v3info, .v3pp').forEach(el => { el.classList.add('rv'); ro.observe(el); });
    // loop videos: play in view, pause out
    const vo = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; if (!calm) v.play().catch(() => {}); } else v.pause(); }), { rootMargin: '200px 0px' });
    root.querySelectorAll('video[data-src]').forEach(v => vo.observe(v));
    // stage scrub
    root.querySelectorAll('.v3stage').forEach(st => {
      const ims = [...st.querySelectorAll('.vw img')], bs = [...st.querySelectorAll('.tabs button')], vw = st.querySelector('.vw');
      const go = i => { ims.forEach((m, j) => m.classList.toggle('on', j === i)); bs.forEach((b, j) => b.classList.toggle('on', j === i)); };
      bs.forEach((b, i) => b.addEventListener('click', () => go(i)));
      vw.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = vw.getBoundingClientRect(); go(Math.min(ims.length - 1, Math.floor((e.clientX - r.left) / r.width * ims.length))); });
      vw.addEventListener('pointerleave', () => go(ims.length - 1));
      let sx = null; vw.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
      vw.addEventListener('touchend', e => { if (sx === null) return; const d = e.changedTouches[0].clientX - sx, cur = ims.findIndex(m => m.classList.contains('on')); if (Math.abs(d) > 40) go(Math.max(0, Math.min(ims.length - 1, cur + (d < 0 ? 1 : -1)))); sx = null; });
    });
    // carousel: drag + arrows + snap + progress + tilt
    root.querySelectorAll('.v3car').forEach(c => {
      const t = c.querySelector('.trk'), pg = c.querySelector('.pg i'), cnt = c.querySelector('.cnt'), n = t.children.length;
      const step = () => t.children[0].getBoundingClientRect().width + 4;
      const upd = () => { const max = t.scrollWidth - t.clientWidth; pg.style.width = (t.clientWidth / t.scrollWidth * 100) + '%'; pg.style.left = (max ? t.scrollLeft / t.scrollWidth * 100 : 0) + '%'; cnt.textContent = String(Math.min(n, Math.round(t.scrollLeft / step()) + 1)).padStart(2, '0') + ' / ' + String(n).padStart(2, '0'); };
      c.querySelector('.pv').addEventListener('click', () => t.scrollBy({ left: -step(), behavior: 'smooth' }));
      c.querySelector('.nx').addEventListener('click', () => t.scrollBy({ left: step(), behavior: 'smooth' }));
      t.addEventListener('scroll', upd, { passive: true }); upd();
      let gx = null, sl = 0, moved = false;
      t.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; gx = e.clientX; sl = t.scrollLeft; moved = false; t.classList.add('drag'); });
      addEventListener('pointermove', e => { if (gx === null) return; if (Math.abs(e.clientX - gx) > 4) moved = true; t.scrollLeft = sl - (e.clientX - gx); });
      addEventListener('pointerup', () => { if (gx === null) return; gx = null; t.classList.remove('drag'); const s = step(); t.scrollTo({ left: Math.round(t.scrollLeft / s) * s, behavior: 'smooth' }); });
      t.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); } }, true);
      if (!calm && !touch) t.querySelectorAll('.tl').forEach(tl => { const tc = tl.querySelector('.tc');
        tl.addEventListener('pointermove', e => { if (gx !== null) return; const r = tl.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; tc.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`; tc.style.setProperty('--gx', (x + .5) * 100 + '%'); tc.style.setProperty('--gy', (y + .5) * 100 + '%'); });
        tl.addEventListener('pointerleave', () => { tc.style.transform = ''; }); });
    });
    // lightbox for still images
    const lbs = [...root.querySelectorAll('img[data-lb]')];
    lbs.forEach((im, i) => im.addEventListener('click', () => openLb(lbs.map(x => x.src), i)));
  }


  function swap() {
    app = document.getElementById('app'); if (!app) return;
    const old = app.querySelector('article.sheet.detail'); if (!old) return;
    const m = location.hash.match(/#\/work\/([^/?]+)/); if (!m) return;
    const W = S.works.filter(w => w.type !== 'clip'), i = W.findIndex(w => w.slug === m[1]); if (i < 0 || !W[i].v3) return;
    const p = W[i], prev = W.find(w => w.slug === old.dataset.prev) || W[(i - 1 + W.length) % W.length], next = W.find(w => w.slug === old.dataset.next) || W[(i + 1) % W.length];
    const film = old.querySelector('.film');
    const tmp = document.createElement('div'); tmp.innerHTML = v3html(p, prev, next, '<i class="v3film"></i>');
    const art = tmp.firstElementChild; art.querySelector('.v3film').replaceWith(film);
    old.replaceWith(art); v3init();
  }
  const start = () => { const a = document.getElementById('app'); if (!a) return; new MutationObserver(swap).observe(a, { childList: true, subtree: true }); swap(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
