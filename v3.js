/* v3 상세페이지 (SILENT) — data.js · app.js 를 건드리지 않고 덧씌우는 확장 파일.
   1) app.js 보다 먼저 실행되어 SILENT 데이터를 v3 구조로 교체
   2) 상세페이지가 그려지면 v3 레이아웃으로 바꾸고 인터랙션 연결 */
(function () {
  const S = window.SITE; if (!S) return;
  const V3 = {
      slug: 'silent', v3: true, tags: ['cinematic'], type: 'film', ratio: 426/180, title: 'SILENT', sub: '3D Cinematic Short Film · 2026', kind: 'Short Film',
      thumb: 't_silent', bg: 'bg_silent', hero: 'v3_m15', heroRatio: '2.39/1', film: 'WATCH FILM · 1:12', video: 'https://vimeo.com/1244675606',
      desc: '2055년, 고요해진 세계. 폐허와 거대한 시설, 깨어나는 존재, 행성 규모의 결말을 한 사람의 시선으로 담은 3D 시네마틱 단편.',
      info: [['RUNTIME', '1:12 · 2.39:1 · 24fps']],
      /* v3 상세: 항목 키가 'v:이름' 이면 vid/이름.mp4 무음 루프(화면에 보일 때 재생), 아니면 img/키.webp 정지 이미지 */
      sections: [
        { title: 'OVERVIEW.', head: 'A World That Stopped Trusting', blocks: [
          { k: 'cols', items: [['INTENT', '전쟁과 혐오가 멈추지 않는다면 세계는 어디에 닿을까. 그 끝의 선택은 한 사람의 광기가 아니라 우리가 만든 세계의 결과라는 질문.'], ['WORLD', '2055년, 전쟁은 일상이 되고 갈등은 데이터로만 기록된다. 누구도 서로를 믿지 않는, 스스로 멈출 수 없는 사회.'], ['STORY', '전쟁과 혐오 말고는 알지 못한 채 자란 주인공. 세계가 멈추지 않는다는 걸 깨닫고, 되돌릴 수 없는 선택을 한다.']] },
          { k: 'loops', ratio: '1040/439', items: [['v3_m01', 'full'], ['v3_m03', 'half'], ['v3_m05', 'half'], ['v3_i06', 'full'], ['v3_m06', 'full'], ['v3_src03', 'half'], ['v3_i07', 'half'], ['v3_i08', 'full'], ['v3_m08', 'full'], ['v3_m07', 'full'], ['v3_i12', 'full'], ['v3_i13', 'full'], ['v3_x10', 'full'], ['v3_m16', 'full'], ['v3_m18', 'full'], ['v3_m21', 'full'], ['v3_m22', 'full']] }] },
        { title: 'CHARACTER & ASSET.', body: '캐릭터 디자인부터 텍스처링, 주요 에셋 모델링까지 직접 제작했습니다.', blocks: [
          { k: 'stage', label: 'CHARACTER · STAGE', ratio: '1040/620', items: [['v3_st1', 'BODY SCULPT'], ['v3_st2', 'CLOTH'], ['v3_st3', 'FINAL']] },
          { k: 'pair', label: 'ZBRUSH · FACE DETAIL', items: [['v3_zbf', '316/416'], ['v3_zb34', '720/416']] },
          { k: 'grid', label: 'TEXTURE · CAPE / ARMOR / SKIN (SUBSTANCE)', cols: 3, ratio: '344/510', items: ['v3_tx1', 'v3_tx2', 'v3_tx3'] },
          { k: 'carousel', label: 'ASSET · MODELING', items: [['v3_as1', '기계 팔'], ['v3_as2', '마스크'], ['v3_as3', '커넥터'], ['v3_as4', '인젝터'], ['v3_as5', '바이러스 키트'], ['v3_as6', '런처']] }] },
        { title: 'POST PROCESSING.', body: 'FX 합성 위주의 장면을 와이퍼와 레이어 브레이크다운으로 보여줍니다. 렌더 위에 빛 · 대기 · 불꽃 · 연기 같은 요소를 한 겹씩 쌓아 최종 컷을 완성했습니다.', blocks: [
          { k: 'grid', label: 'VFX · FINAL SHOTS', cols: 1, loop: true, ratio: '1040/439', items: ['v3_px01', 'v3_px07', 'v3_px22'] },
          { k: 'grid', cols: 2, loop: true, ratio: '518/219', items: ['v3_px13', 'v3_px19'] }] },
        { title: 'AI PIPELINE.', body: '3D로 비효율적인 컷은 AI로 만들고, 컴포지팅으로 3D 컷과 톤을 맞춰 하나의 영상으로 이었습니다.', blocks: [
          { k: 'grid', cols: 2, loop: true, ratio: '518/217', items: ['v3_ai1', 'v3_ai2', 'v3_ai3', 'v3_ai4', 'v3_ai5', 'v3_ai6'] }] },
        { title: 'STYLE FRAME.', body: '영상 흐름 순서대로 정리한 최종 스틸.', blocks: [
          { k: 'grid', label: 'FINAL STILLS', cols: 3, ratio: '344/146', items: ['v3_m01', 'v3_m03', 'v3_i02', 'v3_i06', 'v3_m04', 'v3_m05', 'v3_i07', 'v3_i08', 'v3_m06', 'v3_i09', 'v3_m07', 'v3_i12', 'v3_i13', 'v3_i11', 'v3_i10', 'v3_m08', 'v3_m09', 'v3_m10', 'v3_m11', 'v3_m12', 'v3_m13', 'v3_m14', 'v3_m15', 'v3_i14', 'v3_m16', 'v3_m17', 'v3_m18', 'v3_m20', 'v3_m21', 'v3_m22'] }] },
        { title: 'CREDIT.', blocks: [
          { k: 'credit', items: [['ROLE', '2인 팀 프로젝트\n콘티 · 프리비즈 · 레이아웃 · 캐릭터 · 컴포지팅 · 사운드 담당\n기획 · 룩뎁 · 렌더 공동'], ['TOOLS', 'Cinema 4D · Octane · Redshift\nZBrush · Marvelous · Substance\nEmberGen · After Effects · Premiere']] }] }
      ]
    };
  const i0 = S.works.findIndex(w => w.slug === V3.slug); if (i0 >= 0) S.works[i0] = V3;
  /* AZOR v3 — 쇼츠라 가벼운 구성 · 가운데 정렬 (.v3.az) */
  const iA = S.works.findIndex(w => w.slug === 'azor');
  if (iA >= 0) S.works[iA] = Object.assign({}, S.works[iA], {
    v3: true, cls: 'az', h1: 'AZOR', cat: 'THE FALLEN DEITY  ·  5s VERTICAL CARD  ·  PWNISHER TOP 100  ·  2026', heroRatio: '9/16',
    links: [['TOP 100 MONTAGE', 'Pwnisher · YouTube ↗', 'https://www.youtube.com/watch?v=MbNGuD7mCVw&t=413s'], ['BREAKDOWN', 'Instagram ↗', 'https://www.instagram.com/leefy.creative/reel/DdRLxBlpYm1/']],
    kicker: 'PWNISHER 13TH COMMUNITY CHALLENGE — GAUNTLET OF GODS',
    desc: '봉인된 칼을 뽑으며 힘을 되찾는 캐릭터를 기획했습니다.\n5초 안에 정적인 상태에서 각성까지의 변화가 보이도록 구성했습니다.',
    infoLine: '개인 작업 · 전 과정   /   약 2~3주   /   5s · Vertical 4K',
    sections: [
      { title: 'OVERVIEW.', body: '뿔에서 조명까지, 캐릭터를 정한 레퍼런스를 다섯 갈래로 모았습니다.', blocks: [
        { k: 'grid', label: 'REFERENCE', cols: 1, w: 640, ratio: '1/1', items: ['az_ref'], zones: [['HORNS', 0, 0, 38.6, 47], ['OUTFIT & CLOTH', 38.6, 0, 60.7, 47], ['HALO', 60.7, 0, 100, 47], ['ENVIRONMENT', 0, 47, 47, 100], ['LIGHTING', 47, 47, 100, 100]] }] },
      { title: 'STORYBOARD.', body: '웅크린 정지에서 각성까지, 5초의 흐름을 다섯 컷으로 나눴습니다.', blocks: [
        { k: 'row', timeline: true, ratio: '3/4', items: [['az_s1', 'C01 0.0—0.6s'], ['az_s2', 'C02 0.6—1.4s'], ['az_s3', 'C03 1.4—2.2s'], ['az_s4', 'C04 2.2—3.0s'], ['az_s5', 'C05 3.0—5.0s']] }] },
      { title: 'CHARACTER & ASSET.', body: '스컬핑에서 불꽃까지, 모델링 · 텍스처 · 시뮬레이션 순서로 이어집니다.', blocks: [
        { k: 'grid', label: 'MODELING · ZBRUSH', cols: 2, w: 692, ratio: '344/502', items: ['az_zb01', 'az_zb08'] },
        { k: 'grid', label: 'TEXTURE', cols: 3, ratio: '344/378', items: ['az_tx1', 'az_tx2', 'az_tx3'] },
        { k: 'grid', label: 'MARVELOUS · EMBERGEN  —  LOOP', cols: 2, loop: true, prog: true, ratio: '518/460', items: ['az_mv', 'az_eg'] }] },
      { title: 'POST PROCESSING.', body: '클레이 렌더에서 최종 컷까지, 합성 과정을 와이퍼로 보여줍니다.', blocks: [
        { k: 'grid', label: 'BREAKDOWN · 9.7s', cols: 1, w: 380, loop: true, ratio: '9/16', items: ['az_px01'] }] },
      { title: 'CREDIT.', blocks: [
        { k: 'credit', items: [['ROLE', '개인 작업 · 전 과정'], ['AWARD', 'Pwnisher 13th Challenge · TOP 100'], ['TOOLS', 'C4D · Octane · ZBrush · Marvelous\nSubstance · EmberGen · AE']] }] }
    ]
  });
  const AZ = 'https://cdn.jsdelivr.net/gh/leaf0751-lab/leaf-film-site@8ddf09a3cf56f5d916c92686d2c2111cb6581cd9/'; /* AZOR 새 루프 (assets-az1 브랜치) */
  const AZK = new Set(['az_mv', 'az_eg', 'az_px01', 'az_zb01', 'az_zb08', 'az_tx1', 'az_tx2', 'az_tx3']);
  const ASSET = 'https://lyf-film-assets.figma.site/';
  const ASSET3 = 'https://hush-map-74517433.figma.site/';
  const PX3 = 'https://stuff-canary-27626137.figma.site/'; /* POST 브레이크다운 에셋 (v3_px*) */
  const H3 = k => k.startsWith('v3_px') ? PX3 : ASSET3;
  const img = k => k && AZK.has(k.replace(/_s$/, '')) ? `${AZ}img/${k}.webp` : k && k.startsWith('v3_') ? `${H3(k)}img/${k}.webp` : `${ASSET}img/${k}.webp`;
  const VID3 = 'https://hush-map-74517433.figma.site/';
  const VL = new Set(['v3_ai1', 'v3_ai2', 'v3_ai3', 'v3_ai4', 'v3_ai5', 'v3_ai6', 'v3_i06', 'v3_i07', 'v3_i08', 'v3_i12', 'v3_i13', 'v3_m01', 'v3_m03', 'v3_m05', 'v3_m06', 'v3_m07', 'v3_m08', 'v3_m09', 'v3_m16', 'v3_m18', 'v3_m21', 'v3_m22', 'v3_src03', 'v3_x10', 'v3_px01', 'v3_px22', 'v3_px07', 'v3_px13', 'v3_px19', 'az_mv', 'az_eg', 'az_px01']); /* 루프 영상이 있는 칸 (vid/키.mp4 · 모바일/작은 칸은 키_m.mp4) */
  const SM = /^(v3_(m|i|src|ai|px)\d|az_(mv|eg|px01)$)/; /* 작은 버전(_s, 1280px)이 있는 스틸 */
  const imgTag = (k, sz) => SM.test(k) ? `<img src="${img(k)}" srcset="${img(k + '_s')} 1280w, ${img(k)} 2560w" sizes="${sz || '(max-width:760px) 100vw, 1040px'}" alt="" loading="lazy" data-lb data-full="${img(k)}">` : `<img src="${img(k)}" alt="" loading="lazy" data-lb data-full="${img(k)}">`;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function openLb(list, i) {
    const o = document.createElement('div'); o.className = 'lbox';
    const show = () => { const it = list[i], v = typeof it === 'object' && it.v; o.innerHTML = `${v ? `<video src="${v}" poster="${it.s}" autoplay muted loop playsinline webkit-playsinline disablepictureinpicture disableremoteplayback></video>` : `<img src="${typeof it === 'object' ? it.s : it}" alt="">`}<span class="mono">${i + 1} / ${list.length}</span>${list.length > 1 ? '<button class="lbn p" type="button" aria-label="Previous">‹</button><button class="lbn n" type="button" aria-label="Next">›</button>' : ''}`; };
    show(); document.body.appendChild(o);
    const key = e => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') { i = (i + 1) % list.length; show(); } if (e.key === 'ArrowLeft') { i = (i - 1 + list.length) % list.length; show(); } };
    const close = () => { o.remove(); document.removeEventListener('keydown', key, true); };
    o.addEventListener('click', e => { const bt = e.target.closest('.lbn'); if (bt) { i = (i + (bt.classList.contains('n') ? 1 : -1) + list.length) % list.length; show(); return; } close(); }); document.addEventListener('keydown', key, true);
  }
  let app;
  /* ---------- v3 detail (WWIP header + seamless stack) ---------- */
  function v3media(k, cls, sz) {
    if (!k) return `<div class="v3c empty ${cls || ''}"></div>`;
    if (k.startsWith('v:')) return `<div class="v3c ${cls || ''}"><video data-src="${ASSET}vid/${k.slice(2)}.mp4" muted loop playsinline webkit-playsinline disablepictureinpicture disableremoteplayback preload="none"></video></div>`;
    return `<div class="v3c ${cls || ''}">${imgTag(k, sz)}${(cls || '').includes('loop') && VL.has(k) ? `<video class="lp" data-src="${AZK.has(k) ? AZ : k.startsWith('v3_px') ? PX3 : VID3}vid/${k}${(AZK.has(k) ? '' : sz) || innerWidth <= 760 ? '_m' : ''}.mp4" muted loop playsinline webkit-playsinline disablepictureinpicture disableremoteplayback preload="none" aria-hidden="true"></video>` : ''}<span class="xp" aria-hidden="true">⤢</span></div>`;
  }
  function v3block(b) {
    let h = b.label ? `<div class="v3lab mono">${esc(b.label)}</div>` : '';
    const r = b.ratio || '2.37/1';
    if (b.k === 'loops') return h + `<div class="v3grid two">${b.items.map(([k, sz]) => `<div class="${sz === 'half' ? 'h' : 'f'}" style="aspect-ratio:${r}">${v3media(k, 'loop', sz === 'half' ? '(max-width:760px) 50vw, 520px' : '')}</div>`).join('')}</div>`;
    if (b.k === 'row') return h + `<div class="v3grid v3row${b.timeline ? ' tl' : ''}" style="grid-template-columns:repeat(${b.items.length},1fr)">${b.items.map(([k, c]) => `<figure><div style="aspect-ratio:${r}">${v3media(k, '', `(max-width:760px) 50vw, ${Math.round(1040 / b.items.length)}px`)}</div>${c ? `<figcaption class="kr">${esc(c)}</figcaption>` : ''}</figure>`).join('')}${b.timeline ? '<div class="tlbar" aria-hidden="true"><i></i></div>' : ''}</div>`;
    if (b.k === 'grid') return h + `<div class="v3grid" style="${b.w ? `max-width:${b.w}px;margin:0 auto;` : ''}grid-template-columns:repeat(${b.cols || 2},1fr)">${b.items.map(k => `<div style="aspect-ratio:${r}">${v3media(k, b.loop ? 'loop' : '', (b.cols || 2) > 1 ? `(max-width:760px) ${b.cols > 2 ? 34 : 50}vw, ${Math.round(1040 / (b.cols || 2))}px` : '')}${b.zones ? `<div class="zn">${b.zones.map(([n, x1, y1, x2, y2]) => `<i data-z="${esc(n)}" style="left:${x1}%;top:${y1}%;width:${x2 - x1}%;height:${y2 - y1}%"></i>`).join('')}</div>` : ''}${b.prog ? '<div class="lpb" aria-hidden="true"><i></i></div>' : ''}</div>`).join('')}</div>${b.zones ? `<div class="zt" style="max-width:${b.w || 1040}px">${b.zones.map(([n]) => `<button type="button" class="mono" data-z="${esc(n)}"><i></i>${esc(n)}</button>`).join('')}</div>` : ''}`;
    if (b.k === 'pair') return h + `<div class="v3pair">${b.items.map(([k, rr]) => { const [a, c] = rr.split('/').map(Number); return `<div style="flex:${a / c};aspect-ratio:${rr}">${v3media(k)}</div>`; }).join('')}</div>`;
    if (b.k === 'stage') return h + `<div class="v3stage" data-frames="${b.items.map(i => i[0]).join(',')}"><div class="vw" style="--r:${r}">${b.items.map(([k], i) => `<img src="${img(k)}" alt="" class="${i === b.items.length - 1 ? 'on' : ''}" data-lb data-full="${img(k)}">`).join('')}<div class="th">${b.items.map(([k], i) => `<button class="${i === b.items.length - 1 ? 'on' : ''}" data-i="${i}" aria-label="${i + 1}"><img src="${img(k)}" alt=""></button>`).join('')}</div></div><div class="tabs">${b.items.map(([, l], i) => `<button class="mono ${i === b.items.length - 1 ? 'on' : ''}" data-i="${i}"><i></i>${String(i + 1).padStart(2, '0')}&nbsp;&nbsp;${esc(l)}</button>`).join('')}</div></div>`;
    if (b.k === 'carousel') return h + `<div class="v3car"><div class="trk">${b.items.map(([k, n]) => `<figure class="tl"><div class="tc">${v3media(k)}<figcaption class="kr">${esc(n)}</figcaption></div></figure>`).join('')}</div><div class="ctl"><div class="pg"><i></i></div><span class="mono cnt">01 / ${String(b.items.length).padStart(2, '0')}</span></div></div>`;
    if (b.k === 'credit') return h + `<div class="v3cred">${b.items.map(([a, t]) => `<div><div class="mono">${esc(a)}</div><div class="kr">${esc(t)}</div></div>`).join('')}</div>`;
    if (b.k === 'cols') return h + `<div class="v3cols">${b.items.map(([a, t]) => `<div><div class="mono">${esc(a)}</div><div class="kr">${esc(t)}</div></div>`).join('')}</div>`;
    return h;
  }
  function v3html(p, prev, next, film) {
    const secs = p.sections.map((s, i) => `<section class="v3sec"><div class="no mono">${String(i + 1).padStart(2, '0')}</div><h2>${esc(s.title)}</h2>${s.head ? `<h3>${esc(s.head)}</h3>` : ''}${s.body ? `<p class="kr intro">${esc(s.body)}</p>` : ''}${s.blocks.map(v3block).join('')}</section>`).join('');
    return `<article class="detail v3 ${p.cls || ''}" data-prev="${prev.slug}" data-next="${next.slug}">
      <header class="v3head"><div class="cat mono">${esc(p.cat || p.sub)}</div><h1>${esc(p.h1 || p.title)}</h1></header>
      ${film}
      ${p.links ? `<div class="v3links">${p.links.map(([a, t, u]) => `<a href="${u}" target="_blank" rel="noopener"><span class="mono">${esc(a)}</span><span>${esc(t)}</span></a>`).join('')}</div>` : ''}
      ${p.kicker ? `<div class="v3info ctr"><div class="mono">${esc(p.kicker)}</div><p class="kr">${esc(p.desc || '')}</p><div class="mono il">${esc(p.infoLine || '')}</div></div>` : `<div class="v3info"><p class="kr">${esc(p.desc || '')}</p><div class="cr">${p.info.map(([a, b]) => `<div><div class="mono">${a}</div><div class="kr">${esc(b)}</div></div>`).join('')}</div></div>`}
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
    const vo = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { if (!v.src) { v.muted = true; v.playsInline = true; v.src = v.dataset.src; } if (!calm) v.play().catch(() => {}); } else v.pause(); }), { rootMargin: '200px 0px' });
    root.querySelectorAll('video[data-src]').forEach(v => { vo.observe(v); v.addEventListener('playing', () => v.classList.add('on'), { once: true }); });
    // stage scrub
    root.querySelectorAll('.v3stage').forEach(st => {
      const ims = [...st.querySelectorAll('.vw > img')], bs = [...st.querySelectorAll('.tabs button')], tb = [...st.querySelectorAll('.th button')], vw = st.querySelector('.vw');
      const go = i => { ims.forEach((m, j) => m.classList.toggle('on', j === i)); bs.forEach((b, j) => b.classList.toggle('on', j === i)); tb.forEach((b, j) => b.classList.toggle('on', j === i)); };
      tb.forEach((b, i) => b.addEventListener('click', e => { e.stopPropagation(); go(i); }));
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
      const upd = () => { const max = t.scrollWidth - t.clientWidth; pg.style.width = (t.clientWidth / t.scrollWidth * 100) + '%'; pg.style.left = (max ? t.scrollLeft / t.scrollWidth * 100 : 0) + '%'; cnt.textContent = String(t.scrollLeft >= max - 2 && max > 0 ? n : Math.min(n, Math.round(t.scrollLeft / step()) + 1)).padStart(2, '0') + ' / ' + String(n).padStart(2, '0'); };
      const bar = c.querySelector('.pg'); let bd = null;
      const seek = e => { const r = bar.getBoundingClientRect(), th = pg.getBoundingClientRect().width; t.scrollLeft = Math.max(0, Math.min(1, (e.clientX - r.left - bd) / Math.max(1, r.width - th))) * (t.scrollWidth - t.clientWidth); };
      bar.addEventListener('pointerdown', e => { const ir = pg.getBoundingClientRect(); bd = (e.clientX >= ir.left && e.clientX <= ir.right) ? e.clientX - ir.left : ir.width / 2; bar.setPointerCapture(e.pointerId); bar.classList.add('on'); t.style.scrollSnapType = 'none'; seek(e); e.preventDefault(); });
      bar.addEventListener('pointermove', e => { if (bd !== null) seek(e); });
      const end = () => { if (bd === null) return; bd = null; bar.classList.remove('on'); t.style.scrollSnapType = ''; };
      bar.addEventListener('pointerup', end); bar.addEventListener('pointercancel', end);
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
    if (root.classList.contains('az')) azInit(root, calm, touch);
    // lightbox for still images
    const lbs = [...root.querySelectorAll('img[data-lb]')];
    root.querySelectorAll('.v3c .xp').forEach(x => x.addEventListener('click', () => x.previousElementSibling && x.previousElementSibling.click()));
    lbs.forEach((im, i) => im.addEventListener('click', () => openLb(lbs.map(x => { const lv = x.nextElementSibling && x.nextElementSibling.matches('video.lp') ? x.nextElementSibling.dataset.src.replace(/_m\.mp4$/, '.mp4') : ''; return { s: x.dataset.full || x.currentSrc || x.src, v: lv }; }), i)));
  }

  /* AZOR 인터랙션 — 히어로 틸트 · 줄 페이드 · 레퍼런스 하이라이트 · 스토리보드 타임라인 · 루프 진행 바 */
  function azInit(root, calm, touch) {
    const film = root.querySelector('.film');
    if (film && !calm) {
      film.classList.add('tilt'); const gl = document.createElement('span'); gl.className = 'glare'; film.appendChild(gl);
      if (!touch) {
        film.addEventListener('pointermove', e => { if (film.classList.contains('playing')) return; const r = film.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; film.style.transform = `perspective(1200px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`; film.style.setProperty('--gx', (x + .5) * 100 + '%'); film.style.setProperty('--gy', (y + .5) * 100 + '%'); film.classList.add('hov'); });
        film.addEventListener('pointerleave', () => { film.style.transform = ''; film.classList.remove('hov'); });
      }
      // 무음 루프 미리보기: 데스크톱은 호버, 모바일은 화면에 보이면
      const m = (S.works.find(w => w.slug === 'azor') || {}).video, id = m && (m.match(/vimeo\.com\/(\d+)/) || [])[1];
      const pv = () => { if (!id || film.querySelector('iframe') || !film.querySelector('.ov')) return; const f = document.createElement('iframe'); f.className = 'pv'; f.src = `https://player.vimeo.com/video/${id}?background=1&autoplay=1&loop=1&muted=1&dnt=1`; f.allow = 'autoplay'; f.setAttribute('aria-hidden', 'true'); f.tabIndex = -1; f.addEventListener('load', () => setTimeout(() => f.classList.add('on'), 400)); film.insertBefore(f, film.querySelector('.ov')); };
      if (touch) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { pv(); io.disconnect(); } }), { threshold: .5 }); io.observe(film); } else film.addEventListener('pointerenter', pv, { once: true });
      film.addEventListener('click', () => { film.style.transform = ''; const p = film.querySelector('iframe.pv'); if (p) p.remove(); }, true);
    }
    // 설명글 줄 단위 페이드
    const info = root.querySelector('.v3info.ctr'); if (info && !calm) info.classList.add('stg');
    // 레퍼런스 하이라이트
    root.querySelectorAll('.zn').forEach(zn => {
      const cell = zn.parentElement, tabs = [...zn.closest('.v3sec').querySelectorAll('.zt button')], zs = [...zn.children];
      const set = n => { cell.classList.toggle('zon', !!n); zs.forEach(z => z.classList.toggle('on', z.dataset.z === n)); tabs.forEach(t => t.classList.toggle('on', t.dataset.z === n)); };
      zs.forEach(z => { z.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') set(z.dataset.z); }); z.addEventListener('click', () => cell.querySelector('img').click()); });
      zn.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') set(null); });
      tabs.forEach(t => t.addEventListener('click', () => set(t.classList.contains('on') ? null : t.dataset.z)));
    });
    // 스토리보드 타임라인
    if (!matchMedia('(max-width:760px)').matches) root.querySelectorAll('.v3row.tl').forEach(rw => {
      const figs = [...rw.querySelectorAll('figure')], bar = rw.querySelector('.tlbar'), n = figs.length;
      const at = p => { p = Math.max(0, Math.min(.9999, p)); const i = Math.floor(p * n); figs.forEach((f, j) => f.classList.toggle('dim', j !== i)); bar.style.setProperty('--p', p * 100 + '%'); rw.style.setProperty('--pp', p * 100 + '%'); rw.classList.add('scr'); };
      const off = () => { figs.forEach(f => f.classList.remove('dim')); rw.classList.remove('scr'); };
      const pos = e => { const r = rw.getBoundingClientRect(); return (e.clientX - r.left) / r.width; };
      let auto = 0, drag = false;
      rw.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' || drag) { cancelAnimationFrame(auto); auto = 0; at(pos(e)); } });
      rw.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') off(); });
      rw.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') { drag = true; at(pos(e)); } });
      addEventListener('pointerup', () => { if (drag) { drag = false; off(); } });
      if (!calm) { const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.disconnect(); const t0 = performance.now(); const step = t => { const p = (t - t0) / 5000; if (p >= 1) { off(); auto = 0; return; } at(p); auto = requestAnimationFrame(step); }; auto = requestAnimationFrame(step); }), { threshold: .6 }); io.observe(rw); }
    });
    // 루프 진행 바
    root.querySelectorAll('.lpb').forEach(pb => { const v = pb.parentElement.querySelector('video.lp'), i = pb.firstElementChild; if (!v) return; const tick = () => { if (v.duration) i.style.width = (v.currentTime / v.duration * 100) + '%'; if (document.contains(v)) requestAnimationFrame(tick); }; v.addEventListener('playing', () => requestAnimationFrame(tick), { once: true }); });
    // 두 루프 동시 시작
    const pv2 = [...root.querySelectorAll('.lpb')].map(pb => pb.parentElement.querySelector('video.lp')).filter(Boolean);
    if (pv2.length === 2) pv2.forEach(v => v.addEventListener('playing', () => { const o = pv2.find(x => x !== v); if (o && !o.paused && Math.abs(o.currentTime - v.currentTime) > .08) o.currentTime = v.currentTime; }));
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
    const hi = film && film.querySelector(':scope > img'); if (hi && p.hero && p.hero.startsWith('v3_')) { hi.src = img(p.hero); hi.srcset = `${img(p.hero + '_s')} 1280w, ${img(p.hero)} 2560w`; hi.sizes = '(max-width:760px) 100vw, 1040px'; }
    old.replaceWith(art); v3init();
  }
  const start = () => { const a = document.getElementById('app'); if (!a) return; new MutationObserver(swap).observe(a, { childList: true, subtree: true }); swap(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

/* 스크롤 표시(오른쪽 바) + 맨 위로 버튼 — 긴 페이지에서만 */
(() => {
  const bar = document.createElement('div'); bar.className = 'pgsb'; bar.innerHTML = '<i></i>';
  const top = document.createElement('button'); top.className = 'pgtop'; top.type = 'button'; top.setAttribute('aria-label', 'Back to top'); top.innerHTML = '<span>↑</span>TOP';
  document.body.append(bar, top);
  const th = bar.firstChild; let drag = false, hide;
  const upd = () => {
    const d = document.documentElement, max = d.scrollHeight - innerHeight, long = max > innerHeight * 1.5;
    bar.classList.toggle('long', long); top.classList.toggle('on', long && scrollY > max - innerHeight * 0.8);
    if (!long) return;
    const h = Math.max(24, bar.clientHeight * innerHeight / d.scrollHeight);
    th.style.height = h + 'px'; th.style.transform = `translateY(${(bar.clientHeight - h) * (max ? scrollY / max : 0)}px)`;
    bar.classList.add('on'); clearTimeout(hide); if (!drag) hide = setTimeout(() => bar.classList.remove('on'), 1200);
  };
  const seek = e => { const r = bar.getBoundingClientRect(), max = document.documentElement.scrollHeight - innerHeight; scrollTo(0, Math.max(0, Math.min(1, (e.clientY - r.top) / r.height)) * max); };
  bar.addEventListener('pointerdown', e => { drag = true; bar.setPointerCapture(e.pointerId); bar.classList.add('drag'); seek(e); e.preventDefault(); });
  bar.addEventListener('pointermove', e => { if (drag) seek(e); });
  const end = () => { drag = false; bar.classList.remove('drag'); upd(); };
  bar.addEventListener('pointerup', end); bar.addEventListener('pointercancel', end);
  bar.addEventListener('pointerenter', () => { bar.classList.add('on'); clearTimeout(hide); });
  bar.addEventListener('pointerleave', () => { if (!drag) hide = setTimeout(() => bar.classList.remove('on'), 800); });
  top.addEventListener('click', () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
  addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); addEventListener('hashchange', () => setTimeout(upd, 300));
  new ResizeObserver(upd).observe(document.body); upd();
})();
