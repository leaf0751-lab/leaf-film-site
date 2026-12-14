/* v3 상세페이지 (SILENT) — data.js · app.js 를 건드리지 않고 덧씌우는 확장 파일.
   1) app.js 보다 먼저 실행되어 SILENT 데이터를 v3 구조로 교체
   2) 상세페이지가 그려지면 v3 레이아웃으로 바꾸고 인터랙션 연결 */
(function () {
  const S = window.SITE; if (!S) return;
  const V3 = {
      slug: 'silent', v3: true, tags: ['cinematic'], type: 'film', ratio: 426/180, title: 'SILENT', sub: '3D Cinematic Short Film · 2026', kind: 'Short Film',
      thumb: 't_silent', bg: 'bg_silent', hero: 'v3_m15', heroRatio: '2.39/1', film: 'WATCH FILM · 1:12', video: 'https://vimeo.com/1244675606', filmSrc: 'vid/silent/index.m3u8',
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
  /* v4 간소화 상세 (MAX · SONY · OAKLEY · VOIDER · McLAREN) — 제목 · 영상 · 소개 · 스틸 · 크레딧 · 이전/다음
     스틸 항목: [키, 영상 속 시간(초)] · rows 의 숫자 2개 = 2칸 줄 */
  const V4 = {
    'max-in-space': { cat: '3D CHARACTER ANIMATION  ·  33s SHORT FILM  ·  2025', hr: '16/9', hero: 'v4_mx_h', dur: 33,
      kicker: 'PERSONAL SHORT — LOST IN ZERO GRAVITY',
      desc: '우주선 사고로 무중력에 던져진 MAX —\n당황한 캐릭터의 표정과 몸짓만으로 상황을 전달하는 33초 단편을 기획했습니다.',
      infoLine: '개인 작업 · 전 과정   /   약 1개월   /   33s · 16:9 FHD',
      st: [['v4_mx_01', 2.5], ['v4_mx_02', 6], ['v4_mx_03', 9.5], ['v4_mx_04', 13.8], ['v4_mx_05', 16], ['v4_mx_06', 18.2], ['v4_mx_07', 19], ['v4_mx_08', 20], ['v4_mx_09', 24.3], ['v4_mx_10', 27]],
      rows: [1, 1, 1, 1, 2, 1, 1, 1], sr: '16/9',
      credit: [['ROLE', '개인 작업 · 전 과정'], ['PERIOD', '약 1개월 · 33s · 16:9 FHD'], ['TOOLS', 'Cinema 4D · Redshift · Substance\nAfter Effects · Premiere · Photoshop']] },
    'sony-fx3': { cat: '3D PRODUCT FILM  ·  27s  ·  2025', hr: '16/9', hero: 'v4_sy_h', dur: 27,
      kicker: 'PERSONAL PRODUCT FILM — LIGHT REVEALS THE FORM',
      desc: '빛이 바디 · REC · 렌즈 · 센서를 차례로 비추는 FX3 —\n블랙과 블루 하이라이트로 시네마 카메라의 정밀함을 전달하는 27초 제품 필름을 기획했습니다.',
      infoLine: '개인 작업 · 전 과정   /   약 2주   /   27s · 16:9 FHD',
      st: [['v4_sy_01', 2.5], ['v4_sy_02', 4], ['v4_sy_03', 5.5], ['v4_sy_04', 6.5], ['v4_sy_05', 7.5], ['v4_sy_06', 9], ['v4_sy_07', 10.5], ['v4_sy_08', 12], ['v4_sy_09', 15.5], ['v4_sy_10', 17.5], ['v4_sy_11', 21]],
      rows: [1, 1, 1, 2, 1, 1, 1, 1, 1], sr: '16/9',
      credit: [['ROLE', '개인 작업 · 전 과정'], ['PERIOD', '약 2주 · 27s · 16:9 FHD'], ['TOOLS', 'Cinema 4D · Redshift · Substance\nAfter Effects · Premiere · Photoshop']] },
    'oakley-plantaris': { cat: '3D PRODUCT FILM  ·  18s VERTICAL  ·  2025', hr: '4/5', vt: true, hero: 'v4_ok_h', dur: 18,
      kicker: 'PERSONAL PRODUCT FILM — CLEAR VISION ON MARS',
      desc: '극한의 화성 모래 폭풍 속 OAKLEY 고글 —\n파편이 부딪혀도 흔들림 없는 선명한 시야를 전달하는 18초 세로 제품 필름을 기획했습니다.',
      infoLine: '개인 작업 · 전 과정   /   약 2주   /   18s · 1080×1350',
      st: [['v4_ok_01', 1.5], ['v4_ok_02', 3], ['v4_ok_03', 3.6], ['v4_ok_04', 5.5], ['v4_ok_06', 6.2], ['v4_ok_05', 7], ['v4_ok_07', 10], ['v4_ok_08', 11]],
      rows: [2, 2, 2, 2], sr: '4/5',
      credit: [['ROLE', '개인 작업 · 전 과정'], ['PERIOD', '약 2주 · 18s · 1080×1350'], ['TOOLS', 'Cinema 4D · Redshift\nPremiere · Photoshop · After Effects']] },
    'voider': { cat: 'METAHUMAN CHARACTER  ·  KEY VISUAL POSTER  ·  2025',
      kicker: 'PERSONAL CHARACTER — METAHUMAN KEY VISUAL',
      desc: '메타휴먼으로 만든 캐릭터 VOIDER —\n언리얼 라이팅과 합성으로 캐릭터의 분위기를 전달하는 키 비주얼 스틸을 제작했습니다.',
      infoLine: '개인 작업 · 전 과정   /   약 2주   /   Character · Key Visual Still',
      posters: [['v4_vd_01', 'HOOD'], ['v4_vd_02', 'RUIN'], ['v4_vd_03', 'RUIN BORN']],
      credit: [['ROLE', '개인 작업 · 전 과정'], ['PERIOD', '약 2주 · Key Visual Still'], ['TOOLS', 'Unreal Engine · Substance\nCinema 4D · Photoshop · Marvelous']] },
    'mclaren': { cat: 'AI CINEMATIC FILM  ·  40s  ·  2026', hr: '20/9', hero: 'v4_mc_h', dur: 40, mp4: 'https://lyf-film-assets.figma.site/vid/mclaren.mp4',
      kicker: 'AI PROJECT — SPEED UNVEILED',
      desc: '천에 덮인 차체에서 질주하는 P1까지 —\nAI 생성 컷과 합성으로 McLAREN의 속도와 존재감을 전달하는 40초 시네마틱 필름을 제작했습니다.',
      infoLine: '개인 작업 · AI 프로젝트   /   40s · 16:9 FHD',
      st: [['v4_mc_01', 1.5], ['v4_mc_02', 7], ['v4_mc_03', 10], ['v4_mc_04', 12.5], ['v4_mc_05', 13.5], ['v4_mc_06', 19.3], ['v4_mc_07', 20], ['v4_mc_08', 22.6], ['v4_mc_09', 24], ['v4_mc_10', 25.3], ['v4_mc_11', 27.5], ['v4_mc_12', 32.3]],
      rows: [1, 1, 1, 1, 2, 1, 1, 1, 1, 1], sr: '20/9',
      credit: [['ROLE', '개인 작업 · AI 프로젝트'], ['RUNTIME', '40s · 16:9 FHD'], ['TOOLS', 'AI 이미지 · 영상 생성\nAfter Effects · Premiere']] },
    'ui': { cat: 'FIGMA UI MOTION  ·  16s LOOP  ·  2025', hr: '16/9', hero: 'v4_ui_h', dur: 16, mp4: 'https://lyf-film-assets.figma.site/vid/ui.mp4',
      kicker: 'PERSONAL MOTION — FIGMA UI LOOP',
      desc: '종이처럼 접히고 튀어나오는 Figma 작업 공간 —\n3D 오브젝트와 UI 레이어가 끊김 없이 이어지는 16초 루프 모션을 제작했습니다.',
      infoLine: '개인 작업 · 전 과정   /   16s · 16:9 FHD · Seamless Loop',
      st: [['v4_ui_01', 0.6], ['v4_ui_02', 1.6], ['v4_ui_03', 2.5], ['v4_ui_04', 3.7], ['v4_ui_05', 4.4], ['v4_ui_06', 5.4], ['v4_ui_07', 6.4]],
      rows: [1, 1, 2, 1, 2], sr: '16/9',
      credit: [['ROLE', '개인 작업 · 전 과정'], ['RUNTIME', '16s · 16:9 FHD · Loop'], ['TOOLS', 'Cinema 4D · Redshift\nAfter Effects · Figma']] },
    '3di': { cat: '3D PRODUCT FILM  ·  50s  ·  2025', hr: '16/9', hero: 'v4_lg_h', dur: 50, mp4: 'https://lyf-film-assets.figma.site/vid/3di.mp4',
      kicker: 'PERSONAL PRODUCT FILM — THE SCREEN THAT ROLLS',
      desc: '거실 벽 앞에 놓인 OLED R이 천천히 펼쳐지는 순간 —\n빛과 공간 연출로 롤러블 TV의 우아함을 전달하는 50초 제품 필름을 기획했습니다.',
      infoLine: '개인 작업 · 전 과정   /   50s · 16:9 FHD',
      st: [['v4_lg_01', 1], ['v4_lg_02', 5], ['v4_lg_03', 9], ['v4_lg_04', 15], ['v4_lg_05', 19], ['v4_lg_06', 24], ['v4_lg_07', 29], ['v4_lg_08', 35], ['v4_lg_09', 38], ['v4_lg_10', 43]],
      rows: [1, 1, 2, 1, 1, 2, 1, 1], sr: '16/9',
      credit: [['ROLE', '개인 작업 · 전 과정'], ['RUNTIME', '50s · 16:9 FHD'], ['TOOLS', 'Cinema 4D · Redshift\nAfter Effects · Premiere']] }
  };
  /* UI LOOPING · LG: 클립 → 상세페이지 (메인 배경은 기존 클립 영상) */
  [['ui', 'Figma UI Motion · Loop', 'WATCH FILM · 0:16'], ['3di', '3D Product Film · 2025', 'WATCH FILM · 0:50']].forEach(([sl, sub, film]) => { const j = S.works.findIndex(w => w.slug === sl); if (j >= 0) S.works[j] = Object.assign({}, S.works[j], { type: 'film', sub, kind: sub, thumb: 'c_' + sl, hero: 'c_' + sl, heroRatio: '16/9', bgmp4: 'https://lyf-film-assets.figma.site/vid/' + sl + '.mp4', film, video: '', info: [], sections: [] }); });
  /* McLAREN: 클립 → 상세페이지가 있는 작업으로 (메인 배경은 기존 클립 영상 그대로) */
  const iM = S.works.findIndex(w => w.slug === 'mclaren');
  if (iM >= 0) S.works[iM] = Object.assign({}, S.works[iM], { type: 'film', kind: 'AI Cinematic Film', sub: 'AI Cinematic Film · 2026', thumb: 'c_mclaren', hero: 'c_mclaren', heroRatio: '20/9', bgmp4: 'https://lyf-film-assets.figma.site/vid/mclaren.mp4', film: 'WATCH FILM · 0:40', video: '', info: [], sections: [] });
  /* 순서: … VOIDER → McLAREN → UI LOOPING → LG (피그마 07 · 08 · 09 페이지와 같게) */
  { const a = S.works.findIndex(w => w.slug === 'mclaren'), b = S.works.findIndex(w => w.slug === 'ui'); if (a > b && b >= 0) S.works.splice(b, 0, S.works.splice(a, 1)[0]); }
  Object.keys(V4).forEach(s => { const j = S.works.findIndex(w => w.slug === s); if (j >= 0) S.works[j] = Object.assign({}, S.works[j], { v3: true, v4: V4[s], cls: 'az v4' + (V4[s].vt ? ' vt' : '') + (V4[s].posters ? ' vp' : '') }); });
  const AZ = 'https://cdn.jsdelivr.net/gh/leaf0751-lab/leaf-film-site@27f8cda8b4ab2ff24403e2592415748ef0533743/'; /* AZOR 새 루프 (assets-az1 브랜치) */
  const AZK = new Set(['az_mv', 'az_eg', 'az_px01', 'az_zb01', 'az_zb08', 'az_tx1', 'az_tx2', 'az_tx3']);
  const ASSET = 'https://lyf-film-assets.figma.site/';
  const ASSET3 = 'https://hush-map-74517433.figma.site/';
  const PX3 = 'https://stuff-canary-27626137.figma.site/'; /* POST 브레이크다운 에셋 (v3_px*) */
  const H3 = k => k.startsWith('v3_px') ? PX3 : ASSET3;
  const img = k => k && (AZK.has(k.replace(/_s$/, '')) || k.startsWith('v4_')) ? `${AZ}img/${k}.webp` : k && k.startsWith('v3_') ? `${H3(k)}img/${k}.webp` : `${ASSET}img/${k}.webp`;
  const VID3 = 'https://hush-map-74517433.figma.site/';
  const VL = new Set(['v3_ai1', 'v3_ai2', 'v3_ai3', 'v3_ai4', 'v3_ai5', 'v3_ai6', 'v3_i06', 'v3_i07', 'v3_i08', 'v3_i12', 'v3_i13', 'v3_m01', 'v3_m03', 'v3_m05', 'v3_m06', 'v3_m07', 'v3_m08', 'v3_m09', 'v3_m16', 'v3_m18', 'v3_m21', 'v3_m22', 'v3_src03', 'v3_x10', 'v3_px01', 'v3_px22', 'v3_px07', 'v3_px13', 'v3_px19', 'az_mv', 'az_eg', 'az_px01']); /* 루프 영상이 있는 칸 (vid/키.mp4 · 모바일/작은 칸은 키_m.mp4) */
  const SM = /^(v3_(m|i|src|ai|px)\d|az_(mv|eg|px01)$)/; /* 작은 버전(_s, 1280px)이 있는 스틸 */
  const imgTag = (k, sz) => SM.test(k) ? `<img src="${img(k)}" srcset="${img(k + '_s')} 1280w, ${img(k)} 2560w" sizes="${sz || '(max-width:760px) 100vw, 1040px'}" alt="" loading="lazy" data-lb data-full="${img(k)}">` : `<img src="${img(k)}" alt="" loading="lazy" data-lb data-full="${img(k)}">`;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function openLb(list, i, pd) {
    const o = document.createElement('div'); o.className = 'lbox';
    const show = () => { const it = list[i], v = typeof it === 'object' && it.v; o.innerHTML = `${v ? `<video src="${v}" poster="${it.s}" autoplay muted loop playsinline webkit-playsinline disablepictureinpicture disableremoteplayback></video>` : `<img src="${typeof it === 'object' ? it.s : it}" alt="">`}<span class="mono">${pd ? `${String(i + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}` : `${i + 1} / ${list.length}`}</span>${list.length > 1 ? '<button class="lbn p" type="button" aria-label="Previous">‹</button><button class="lbn n" type="button" aria-label="Next">›</button>' : ''}`; };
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
  /* 이전/다음 — 작품 인덱스 띠 (C안): 전체 작품 썸네일 + 현재 작품 표시 + 글자 이전/다음 */
  const SHORT = { 'the fallen deity : azor': 'AZOR', 'max in space': 'MAX', 'sony fx3': 'SONY', 'oakley plantaris': 'OAKLEY', 'ui looping': 'UI LOOPING', 'lg signature oled r': 'LG OLED R' };
  function endnav(p, prev, next) {
    const W = S.works.filter(w => w.type !== 'clip'), n = W.length, ci = W.findIndex(w => w.slug === p.slug);
    return `<nav class="v3end idx" aria-label="Works">
      <div class="ih mono"><span>ALL WORKS</span><span>${pad(ci + 1)} / ${pad(n)}</span></div>
      <div class="strip">${W.map((w, i) => `<a href="#/work/${w.slug}" class="${i === ci ? 'cur4' : ''}"${i === ci ? ' aria-current="page"' : ''}><div class="im"><img src="${img(w.thumb)}" alt="" loading="lazy"></div><span class="mono">${pad(i + 1)}&nbsp;&nbsp;${esc(SHORT[w.title.toLowerCase()] || w.title)}</span></a>`).join('')}</div>
      <div class="pn"><a href="#/work/${prev.slug}" class="pv"><h4><i>←</i> <span class="fl">${esc(prev.title)}</span><span class="sh">${esc(SHORT[prev.title.toLowerCase()] || prev.title)}</span></h4><span class="mono">PREVIOUS</span></a><a href="#/work/${next.slug}" class="nx"><h4><span class="fl">${esc(next.title)}</span><span class="sh">${esc(SHORT[next.title.toLowerCase()] || next.title)}</span> <i>→</i></h4><span class="mono">NEXT</span></a></div>
    </nav>`;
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
      ${endnav(p, prev, next)}
    </article>`;
  }
  /* 상세페이지 왼쪽 메뉴 아래 챕터 목차 (Lab 28 Chapter Progress) — 스크롤 위치의 파트가 밝아지고 선이 채워짐, 누르면 그 파트로 이동 */
  function chap(root) {
    const side = app.querySelector('.side'); if (!side) return;
    side.querySelectorAll('.chap').forEach(n => n.remove());
    const h2 = s => (s.querySelector('h2') ? s.querySelector('h2').textContent : '').replace(/\.\s*$/, '').trim();
    let parts;
    if (root.classList.contains('v4')) {
      const vp = root.classList.contains('vp');
      parts = vp ? [['POSTERS', root.querySelector('.v4p')], ['INFO', root.querySelector('.v3info')], ['CREDIT', root.querySelector('.v4cr')]]
        : [['FILM', root.querySelector('.film')], ['STILLS', root.querySelector('.v4s')], ['CREDIT', root.querySelector('.v4cr')]];
    } else parts = [['FILM', root.querySelector('.film')], ...[...root.querySelectorAll('.v3sec')].map(s => [h2(s), s])];
    parts = parts.filter(([t, el]) => t && el);
    if (parts.length < 2) return;
    const nav = document.createElement('nav'); nav.className = 'chap'; nav.setAttribute('aria-label', 'Chapters');
    nav.innerHTML = `<span class="ch">CHAPTER</span>${parts.map(([t], i) => `<a href="javascript:void 0" data-i="${i}"><i></i><span>${String(i + 1).padStart(2, '0')}  ${esc(t)}</span></a>`).join('')}`;
    const soc = side.querySelector('.soc'), anchor = soc && soc.previousElementSibling && soc.previousElementSibling.classList.contains('gap') ? soc.previousElementSibling : soc;
    side.insertBefore(nav, anchor || null);
    const as = [...nav.querySelectorAll('a')];
    as.forEach((a, i) => a.addEventListener('click', () => { const y = parts[i][1].getBoundingClientRect().top + scrollY - 40; window.__lenis ? window.__lenis.scrollTo(y, { duration: 1.4 }) : scrollTo({ top: y, behavior: 'smooth' }); }));
    let raf = 0;
    const upd = () => { raf = 0; if (!document.contains(root)) { removeEventListener('scroll', on); return; } let cur = 0; parts.forEach(([, el], i) => { if (el.getBoundingClientRect().top < innerHeight * .45) cur = i; }); as.forEach((a, i) => { a.classList.toggle('on', i === cur); a.classList.toggle('done', i < cur); }); };
    const on = () => { if (!raf) raf = requestAnimationFrame(upd); };
    addEventListener('scroll', on, { passive: true }); upd();
  }
  function v3init() {
    const root = app.querySelector('.v3'); if (!root) return;
    chap(root);
    const strip = root.querySelector('.v3end.idx .strip'), cur = strip && strip.querySelector('.cur4'); if (cur && strip.scrollWidth > strip.clientWidth) strip.scrollLeft = cur.offsetLeft - (strip.clientWidth - cur.clientWidth) / 2;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, touch = matchMedia('(hover: none)').matches;
    // reveal
    // 화면에 들어오면 나타나고, 아래로 빠지면 다시 숨겨서 올렸다 내려도 매번 다시 나타남
    const ro = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); else if (e.boundingClientRect.top > 0) e.target.classList.remove('in'); }), { rootMargin: '0px 0px -8% 0px' });
    root.querySelectorAll('.v3sec > *, .v3info, .v3pp, .v4c').forEach(el => { el.classList.add('rv'); ro.observe(el); });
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
    if (root.classList.contains('az') && !root.classList.contains('v4')) azInit(root, calm, touch);
    // lightbox for still images
    const lbs = [...root.querySelectorAll('img[data-lb]')].filter(x => !x.closest('.v4s'));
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


  /* ---------- v4 간소화 상세 ---------- */
  const pad = n => String(n).padStart(2, '0');
  const tc = s => `${pad(Math.floor(s / 60))}:${pad(Math.floor(s % 60))}`;
  const v4w = k => k.startsWith('v4_ok') ? [720, 1080] : k.startsWith('v4_vd') ? [800, 1600] : [1280, 1920];
  const v4img = (k, sz, cls) => `<img src="${img(k)}" srcset="${img(k + '_s')} ${v4w(k)[0]}w, ${img(k)} ${v4w(k)[1]}w" sizes="${sz}" alt="" loading="lazy" decoding="async"${cls ? ` class="${cls}"` : ''} data-full="${img(k)}">`;
  function v4html(p, prev, next, film) {
    const v = p.v4, sz1 = '(max-width:760px) 100vw, 1040px', sz2 = '(max-width:760px) 50vw, 520px';
    let stills = '';
    if (v.st) {
      let k = 0;
      stills = `<section class="v4s" aria-label="Stills">${v.rows.map(n => { const cells = v.st.slice(k, k + n).map(([key, t]) => { k++; return `<figure class="v4c" data-n="${k}" data-t="${t}" style="aspect-ratio:${v.sr}">${v4img(key, n > 1 ? sz2 : sz1).replace('<img ', '<img data-lb ')}<figcaption class="v4l mono">SHOT ${pad(k)} / ${pad(v.st.length)}&nbsp;&nbsp;·&nbsp;&nbsp;${tc(t)}</figcaption></figure>`; }).join(''); return `<div class="v4r${n > 1 ? ' two' : ''}">${cells}</div>`; }).join('')}</section>`;
    }
    const posters = v.posters ? `<section class="v4p" aria-label="Posters"><div class="trk">${v.posters.map(([key, l], i) => `<figure class="pc" style="--d:${i * .12}s"><button type="button" class="pi" aria-label="${pad(i + 1)} ${esc(l)}">${v4img(key, '(max-width:760px) 75vw, 334px')}<span class="gl" aria-hidden="true"></span></button><figcaption class="mono">${pad(i + 1)}&nbsp;&nbsp;${esc(l)}</figcaption></figure>`).join('')}</div><div class="dots" aria-hidden="true">${v.posters.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div></section>` : '';
    const links = p.behance ? `<div class="v3links"><a href="${p.behance}" target="_blank" rel="noopener"><span class="mono">BEHANCE</span><span>Project page ↗</span></a></div>` : '';
    return `<article class="detail v3 ${p.cls || ''}" data-prev="${prev.slug}" data-next="${next.slug}">
      <header class="v3head"><div class="cat mono">${esc(v.cat)}</div><h1>${esc(p.title)}</h1></header>
      ${v.posters ? posters : film + links}
      <div class="v3info ctr"><div class="mono">${esc(v.kicker)}</div><p class="kr">${esc(v.desc)}</p><div class="mono il">${esc(v.infoLine)}</div></div>
      ${stills}
      <section class="v3sec v4cr"><h2>CREDIT.</h2><div class="v3cred">${v.credit.map(([a, t]) => `<div><div class="mono">${esc(a)}</div><div class="kr">${esc(t)}</div></div>`).join('')}</div></section>
      ${endnav(p, prev, next)}
      ${v.st ? `<div class="v4cnt mono" aria-hidden="true"><span class="n">SHOT 01 / ${pad(v.st.length)}</span><span class="d">·</span><span class="t">${tc(v.st[0][1])}</span><i><b></b></i></div>` : ''}
    </article>`;
  }
  /* 자체 영상 플레이어 — 사이트 톤 (모노 글자 · 1px 진행선) */
  function vplayer(f, src) {
    const ov = f.querySelector('.ov'); if (ov) ov.remove();
    f.classList.add('vp4');
    const hls = /\.m3u8($|\?)/.test(src);
    f.insertAdjacentHTML('beforeend', `<video class="mp4" ${hls ? '' : `src="${src}"`} autoplay playsinline preload="auto"></video><div class="vpc mono"><div class="sk"><i class="bf"></i><i class="pr"></i><b></b></div><div class="rw"><button type="button" class="pp">PAUSE</button><span class="tm">00:00 / 00:00</span><span class="sp"></span><span class="vol"><button type="button" class="mu">VOL</button><span class="vs" role="slider" aria-label="Volume" aria-valuemin="0" aria-valuemax="100" tabindex="0"><i class="vf"></i><b></b></span><span class="vn">100</span></span><button type="button" class="fs" aria-label="Fullscreen" title="Fullscreen"><span class="i1"><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M1.5 5.5v-4h4M10.5 1.5h4v4M14.5 10.5v4h-4M5.5 14.5h-4v-4"/></svg></span><span class="i2"><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M5.5 1.5v4h-4M14.5 5.5h-4v-4M10.5 14.5v-4h4M1.5 10.5h4v4"/></svg></span></button></div></div>`);
    const vd = f.querySelector('video.mp4'), c = f.querySelector('.vpc'), sk = c.querySelector('.sk'), pr = sk.querySelector('.pr'), bf = sk.querySelector('.bf'), kn = sk.querySelector('b'), pp = c.querySelector('.pp'), tm = c.querySelector('.tm'), mu = c.querySelector('.mu'), vs = c.querySelector('.vs'), vf = c.querySelector('.vf'), vk = vs.querySelector('b'), vn = c.querySelector('.vn'), fs = c.querySelector('.fs');
    /* 원본 화질 스트리밍(HLS, 같은 사이트에서 제공): 사파리는 기본 재생, 그 외는 hls.js */
    if (hls) { const mse = window.MediaSource && MediaSource.isTypeSupported && MediaSource.isTypeSupported('video/mp4; codecs="avc1.640033"'); if (!mse && vd.canPlayType('application/vnd.apple.mpegurl')) { vd.src = src; vd.play().catch(() => {}); } else { const go = () => { const h = new window.Hls({ startLevel: -1, capLevelToPlayerSize: false, maxBufferLength: 30, startFragPrefetch: true }); h.loadSource(src); h.attachMedia(vd); h.on(window.Hls.Events.MANIFEST_PARSED, () => vd.play().catch(() => { f.classList.add('paused'); })); f._hls = h; }; if (window.Hls) go(); else if (document.getElementById('hlsjs')) document.getElementById('hlsjs').addEventListener('load', go, { once: true }); else { const sc = document.createElement('script'); sc.src = 'https://cdn.jsdelivr.net/npm/hls.js@1.7.5/dist/hls.light.min.js'; sc.onload = go; document.head.appendChild(sc); } } }
    const upd = () => { const d = vd.duration || 0, t = vd.currentTime || 0, r = d ? t / d : 0; pr.style.transform = `scaleX(${r})`; kn.style.left = r * 100 + '%'; tm.textContent = `${tc(t)} / ${tc(d)}`; if (vd.buffered.length && d) bf.style.transform = `scaleX(${vd.buffered.end(vd.buffered.length - 1) / d})`; };
    const st = () => { pp.textContent = vd.paused ? 'PLAY' : 'PAUSE'; f.classList.toggle('paused', vd.paused); const lv = vd.muted ? 0 : vd.volume; vf.style.transform = `scaleX(${lv})`; vk.style.left = lv * 100 + '%'; vn.textContent = String(Math.round(lv * 100)).padStart(2, '0'); vs.setAttribute('aria-valuenow', Math.round(lv * 100)); mu.textContent = lv ? 'VOL' : 'MUTE'; };
    ['timeupdate', 'loadedmetadata', 'progress', 'seeked'].forEach(e => vd.addEventListener(e, upd)); ['play', 'pause', 'volumechange'].forEach(e => vd.addEventListener(e, st));
    vd.addEventListener('ended', () => { f.classList.add('show'); st(); });
    /* 틀 비율을 영상 비율에 맞춰 좌우·위아래 검은 띠 없애기 (v4는 cover라 제외) */
    if (!f.classList.contains('v4f')) vd.addEventListener('loadedmetadata', () => { if (vd.videoWidth && vd.videoHeight) f.style.aspectRatio = vd.videoWidth + ' / ' + vd.videoHeight; });
    const tg = () => { vd.paused ? vd.play().catch(() => {}) : vd.pause(); };
    pp.addEventListener('click', e => { e.stopPropagation(); tg(); }); vd.addEventListener('click', tg);
    mu.addEventListener('click', e => { e.stopPropagation(); if (vd.muted || !vd.volume) { vd.muted = false; if (!vd.volume) vd.volume = .6; } else vd.muted = true; });
    let vdr = false; const vset = e => { const r = vs.getBoundingClientRect(), x = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); vd.volume = x; vd.muted = x === 0; };
    vs.addEventListener('pointerdown', e => { e.stopPropagation(); vdr = true; vs.setPointerCapture(e.pointerId); vs.classList.add('dr'); vset(e); });
    vs.addEventListener('pointermove', e => { if (vdr) vset(e); }); const vend = () => { vdr = false; vs.classList.remove('dr'); }; vs.addEventListener('pointerup', vend); vs.addEventListener('pointercancel', vend); vs.addEventListener('click', e => e.stopPropagation());
    vs.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { vd.muted = false; vd.volume = Math.min(1, vd.volume + .1); e.preventDefault(); } if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { vd.volume = Math.max(0, vd.volume - .1); e.preventDefault(); } });
    /* 전체화면: 브라우저 전체화면이 막힌 곳(미리보기 iframe 등)에서는 화면 꽉 채우기로 대체 */
    const pfsKey = e => { if (e.key === 'Escape') { e.stopImmediatePropagation(); e.preventDefault(); pfs(false); } };
    const pfs = on => { f.classList.toggle('pfs', on); document.documentElement.classList.toggle('pfs-on', on); if (on) addEventListener('keydown', pfsKey, true); else removeEventListener('keydown', pfsKey, true); };
    const isFull = () => document.fullscreenElement === f || document.webkitFullscreenElement === f || f.classList.contains('pfs');
    fs.addEventListener('click', e => { e.stopPropagation();
      if (isFull()) { if (f.classList.contains('pfs')) pfs(false); else (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; }
      const rq = f.requestFullscreen || f.webkitRequestFullscreen;
      if (rq && (document.fullscreenEnabled || document.webkitFullscreenEnabled)) { try { const r = rq.call(f); if (r && r.catch) r.catch(() => pfs(true)); } catch (_) { pfs(true); } }
      else if (vd.webkitEnterFullscreen && !rq) vd.webkitEnterFullscreen(); else pfs(true); });
    const fsc = () => { if (!document.contains(f)) { removeEventListener('fullscreenchange', fsc); return; } f.classList.toggle('isfs', isFull()); };
    addEventListener('fullscreenchange', fsc); addEventListener('webkitfullscreenchange', fsc);
    new MutationObserver(() => fsc()).observe(f, { attributes: true, attributeFilter: ['class'] });
    let dr = false; const seek = e => { const r = sk.getBoundingClientRect(); if (vd.duration) vd.currentTime = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * vd.duration; upd(); };
    sk.addEventListener('pointerdown', e => { e.stopPropagation(); dr = true; sk.setPointerCapture(e.pointerId); sk.classList.add('dr'); seek(e); });
    sk.addEventListener('pointermove', e => { if (dr) seek(e); }); const end = () => { dr = false; sk.classList.remove('dr'); }; sk.addEventListener('pointerup', end); sk.addEventListener('pointercancel', end);
    sk.addEventListener('click', e => e.stopPropagation());
    let hid; const show = () => { f.classList.add('show'); clearTimeout(hid); hid = setTimeout(() => { if (!vd.paused && !dr && !vdr) f.classList.remove('show'); }, 2200); };
    f.addEventListener('pointermove', show); f.addEventListener('pointerdown', show); show(); st();
    vd.play().catch(() => { st(); });
  }
  function v4init(root, p) {
    const v = p.v4, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, touch = matchMedia('(hover: none)').matches;
    // 샷 카운터 + 진행 바 (스틸 구간에 있을 때만)
    const cnt = root.querySelector('.v4cnt'), sec = root.querySelector('.v4s');
    if (cnt && sec) {
      const cells = [...sec.querySelectorAll('.v4c')], n = cells.length, dur = v.dur, nEl = cnt.querySelector('.n'), tEl = cnt.querySelector('.t'), bar = cnt.querySelector('b');
      document.body.appendChild(cnt);
      let raf = 0, last = -1;
      const bye = () => { removeEventListener('scroll', on); removeEventListener('resize', on); removeEventListener('hashchange', bye); cnt.remove(); };
      const upd = () => {
        raf = 0; if (!document.contains(root)) { bye(); return; }
        const sr = sec.getBoundingClientRect(), vis = sr.top < innerHeight * .7 && sr.bottom > innerHeight * .3;
        cnt.classList.toggle('on', vis); if (!vis) return;
        const mid = innerHeight / 2; let bi = 0, bd = 1e9;
        cells.forEach((c, i) => { const r = c.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - mid); if (d < bd) { bd = d; bi = i; } });
        if (bi === last) return; last = bi;
        const t = +cells[bi].dataset.t;
        nEl.textContent = `SHOT ${pad(+cells[bi].dataset.n)} / ${pad(n)}`; tEl.textContent = `${tc(t)} / ${tc(dur)}`; bar.style.transform = `scaleX(${Math.min(1, t / dur)})`;
        cells.forEach((c, i) => c.classList.toggle('now', i === bi));
      };
      const on = () => { if (!raf) raf = requestAnimationFrame(upd); };
      addEventListener('scroll', on, { passive: true }); addEventListener('resize', on); addEventListener('hashchange', bye); upd();
    }
    // 스틸 라이트박스
    const ls = [...root.querySelectorAll('.v4s img[data-lb]')];
    ls.forEach((im, i) => im.addEventListener('click', () => openLb(ls.map(x => x.dataset.full), i, true)));
    // VOIDER 포스터: 등장 · 호버 집중/틸트 · 클릭 뷰어 · 모바일 스냅 + 점
    const pw = root.querySelector('.v4p');
    if (pw) {
      const trk = pw.querySelector('.trk'), pcs = [...pw.querySelectorAll('.pc')], dots = [...pw.querySelectorAll('.dots i')], full = pcs.map(pc => pc.querySelector('img').dataset.full);
      if (!calm) { pw.classList.add('pre'); const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { pw.classList.add('in'); io.disconnect(); setTimeout(() => pw.classList.remove('pre', 'in'), 1100); } }), { threshold: .15 }); io.observe(pw); }
      pcs.forEach((pc, i) => {
        const b = pc.querySelector('.pi');
        b.addEventListener('click', () => openLb(full, i, true));
        if (calm || touch) return;
        pc.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { trk.classList.add('hv'); pc.classList.add('on'); } });
        pc.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = b.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; b.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`; b.style.setProperty('--gx', (x + .5) * 100 + '%'); b.style.setProperty('--gy', (y + .5) * 100 + '%'); });
        pc.addEventListener('pointerleave', () => { trk.classList.remove('hv'); pc.classList.remove('on'); b.style.transform = ''; });
      });
      trk.addEventListener('scroll', () => { const w = pcs[0].getBoundingClientRect().width, i = Math.max(0, Math.min(pcs.length - 1, Math.round(trk.scrollLeft / Math.max(1, w + 12)))); dots.forEach((d, j) => d.classList.toggle('on', j === i)); }, { passive: true });
    }
  }

  function swap() {
    app = document.getElementById('app'); if (!app) return;
    const old = app.querySelector('article.sheet.detail'); if (!old) return;
    const m = location.hash.match(/#\/work\/([^/?]+)/); if (!m) return;
    const W = S.works.filter(w => w.type !== 'clip'), i = W.findIndex(w => w.slug === m[1]); if (i < 0 || !W[i].v3) return;
    const p = W[i], prev = W.find(w => w.slug === old.dataset.prev) || W[(i - 1 + W.length) % W.length], next = W.find(w => w.slug === old.dataset.next) || W[(i + 1) % W.length];
    let film = old.querySelector('.film');
    if (p.v4) {
      const v = p.v4, ov = film && film.querySelector('.ov');
      if (!v.posters) { const f = document.createElement('div'); f.className = 'film v4f'; f.style.setProperty('--hr', v.hr); f.innerHTML = v4img(v.hero, v.vt ? '(max-width:760px) 80vw, 468px' : '(max-width:760px) 100vw, 1040px').replace(' loading="lazy"', ' fetchpriority="high"'); if (ov) { if (v.mp4) { ov.dataset.mp4 = v.mp4; f.addEventListener('click', e => { if (!e.target.closest('.ov')) return; e.stopPropagation(); e.preventDefault(); vplayer(f, v.mp4); }, true); } f.appendChild(ov); } film = f; }
      const tmp = document.createElement('div'); tmp.innerHTML = v4html(p, prev, next, '<i class="v3film"></i>');
      const art = tmp.firstElementChild, ph = art.querySelector('.v3film'); if (ph) ph.replaceWith(film);
      old.replaceWith(art); v3init(); v4init(art, p); toTop(); return;
    }
    const tmp = document.createElement('div'); tmp.innerHTML = v3html(p, prev, next, '<i class="v3film"></i>');
    const art = tmp.firstElementChild; art.querySelector('.v3film').replaceWith(film);
    /* 페이지 열리면 재생기(hls.js)와 첫 조각을 미리 받아 두기 → WATCH FILM 누르면 바로 재생 */
    if (p.filmSrc) { if (!window.Hls && !document.getElementById('hlsjs')) { const sc = document.createElement('script'); sc.id = 'hlsjs'; sc.src = 'https://cdn.jsdelivr.net/npm/hls.js@1.7.5/dist/hls.light.min.js'; document.head.appendChild(sc); } const base = p.filmSrc.replace(/[^/]*$/, ''); fetch(p.filmSrc).then(r => r.text()).then(t => { const segs = t.split('\n').filter(l => l && !l.startsWith('#')).slice(0, 1), init = (t.match(/URI="([^"]+)"/) || [])[1]; [init, ...segs].filter(Boolean).forEach(u => fetch(base + u, { priority: 'low' }).catch(() => {})); }).catch(() => {}); }
    if (p.filmSrc && film && film.querySelector('.ov')) film.addEventListener('click', e => { if (!e.target.closest('.ov')) return; e.stopPropagation(); e.preventDefault(); vplayer(film, p.filmSrc); }, true);
    const hi = film && film.querySelector(':scope > img'); if (hi && p.hero && p.hero.startsWith('v3_')) { hi.src = img(p.hero); hi.srcset = `${img(p.hero + '_s')} 1280w, ${img(p.hero)} 2560w`; hi.sizes = '(max-width:760px) 100vw, 1040px'; }
    old.replaceWith(art); v3init(); toTop();
  }
  /* 상세 → 다른 상세(이전/다음 · 메뉴)로 넘어갈 때 항상 맨 위에서 시작 (부드러운 스크롤 위치까지 초기화) */
  const toTop = () => { if (window.__lenis) { window.__lenis.resize && window.__lenis.resize(); window.__lenis.scrollTo(0, { immediate: true, force: true }); } window.scrollTo(0, 0); };
  addEventListener('hashchange', () => { if (/#\/work\/[^/?]+$/.test(location.hash)) { toTop(); requestAnimationFrame(toTop); } });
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

/* Interaction Lab 추가 시안 (10~16) — 메뉴에는 없고 #/lab 주소로만 열림 */
(function () {
  const AZ = 'https://cdn.jsdelivr.net/gh/leaf0751-lab/leaf-film-site@27f8cda8b4ab2ff24403e2592415748ef0533743/img/';
  const I = k => AZ + k + '.webp', IS = k => /^http/.test(k) ? k : AZ + k + '_s.webp', VID = 'https://lyf-film-assets.figma.site/vid/';
  const pad = n => String(n).padStart(2, '0');
  const sec = (n, t, d, inner) => `<section class="lx lxx"><div class="lx-h"><span class="mono">${n}</span><h2>${t}</h2><p class="kr">${d}</p></div>${inner}</section>`;
  const LIST = [['SILENT', 'https://lyf-film-assets.figma.site/img/t_silent.webp'], ['MAX IN SPACE', 'v4_mx_05'], ['SONY FX3', 'v4_sy_h'], ['OAKLEY PLANTARIS', 'v4_ok_h'], ['McLAREN', 'v4_mc_h'], ['UI LOOPING', 'v4_ui_h'], ['LG SIGNATURE OLED R', 'v4_lg_h']];
  const SEQ = ['v4_sy_01', 'v4_sy_02', 'v4_sy_03', 'v4_sy_04', 'v4_sy_05', 'v4_sy_06', 'v4_sy_07', 'v4_sy_08', 'v4_sy_09', 'v4_sy_10', 'v4_sy_11'];
  const SEQT = [2.5, 4, 5.5, 6.5, 7.5, 9, 10.5, 12, 15.5, 17.5, 21];
  function build(art) {
    art.classList.add('x');
    art.insertAdjacentHTML('beforeend', `
      ${sec('10', 'Cursor Preview List', '작품 이름 위에 마우스를 올리면 커서를 따라 작은 미리보기가 떠다녀요. WORK 목록을 글자형으로 만들 때.',
        `<div class="cpl">${LIST.map(([t, k], i) => `<a href="javascript:void 0" data-k="${k}"><span class="mono">${pad(i + 1)}</span><b>${t}</b></a>`).join('')}<div class="cpv"><img alt=""></div></div>`)}
      ${sec('11', 'Spotlight Reveal', '흑백 화면 위에서 커서 주변만 원래 색으로 보여요. 컬러 그레이딩 전/후, 라이팅 강조에.',
        `<div class="spot" style="aspect-ratio:16/9"><img src="${IS('v4_lg_08')}" alt="" class="g"><img src="${IS('v4_lg_08')}" alt="" class="c"></div>`)}
      ${sec('12', 'Scroll Flipbook', '스크롤하는 동안 화면이 고정되고 스틸이 영상처럼 한 장씩 넘어가요. 시간 표시가 같이 움직여요.',
        `<div class="flip"><div class="fs"><div class="fr" style="aspect-ratio:16/9">${SEQ.map((k, i) => `<img src="${IS(k)}" alt="" class="${i ? '' : 'on'}">`).join('')}</div><div class="fi mono"><span class="n">SHOT 01 / ${pad(SEQ.length)}</span><span class="t">00:02 / 00:27</span></div><div class="fb"><i></i></div></div></div>`)}
      ${sec('13', 'Hover Video Preview', '스틸 위에 마우스를 올리면 그 자리에서 무음 영상이 재생되고, 아래 선이 재생 위치를 보여줘요. 모바일은 화면에 보이면 재생.',
        `<div class="two hvp">${[['v4_ui_h', 'ui', 'UI LOOPING'], ['v4_mc_h', 'mclaren', 'McLAREN']].map(([k, v, t]) => `<figure><div class="hv" style="aspect-ratio:16/9"><img src="${IS(k)}" alt=""><video muted loop playsinline preload="none" data-src="${VID}${v}.mp4"></video><i class="pl"></i></div><figcaption class="mono">${t}  ·  HOVER TO PLAY</figcaption></figure>`).join('')}</div>`)}
      ${sec('14', 'Title Mask Rise', '제목 글자가 아래에서 한 글자씩 올라와요. 상세페이지 제목이나 섹션 제목 등장에. (다시 보려면 스크롤을 올렸다 내리세요)',
        `<div class="tmr"><h3 aria-label="LG SIGNATURE OLED R">${'LG SIGNATURE OLED R'.split('').map((c, i) => `<span style="--i:${i}"><i>${c === ' ' ? '&nbsp;' : c}</i></span>`).join('')}</h3><p class="mono">3D PRODUCT FILM  ·  50s  ·  2025</p></div>`)}
      ${sec('15', 'Detail Lens', '이미지 위에 마우스를 올리면 돋보기 안에 원본 해상도로 확대돼요. 텍스처, 모델링 디테일을 보여줄 때.',
        `<div class="lens" style="aspect-ratio:4/5"><img src="${IS('v4_vd_02')}" alt=""><span class="lz"></span></div>`)}
      ${sec('16', 'Pinned Horizontal Scroll', '아래로 스크롤하면 화면이 고정된 채로 스틸 줄이 옆으로 흘러가요. 스토리보드, 스타일프레임 나열에.',
        `<div class="phs"><div class="ps"><div class="pt">${['v4_mc_01', 'v4_mc_03', 'v4_mc_05', 'v4_mc_07', 'v4_mc_09', 'v4_mc_11', 'v4_mc_12'].map((k, i) => `<figure><img src="${IS(k)}" alt=""><figcaption class="mono">${pad(i + 1)}</figcaption></figure>`).join('')}</div><div class="pb"><i></i></div></div></div>`)}
    `);
    init(art);
  }
  function init(art) {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
    // 10 cursor preview
    const cpl = art.querySelector('.cpl'), cpv = cpl.querySelector('.cpv'), cim = cpv.querySelector('img');
    let tx = 0, ty = 0, x = 0, y = 0, on = false, raf = 0;
    const loop = () => { x += (tx - x) * .16; y += (ty - y) * .16; cpv.style.transform = `translate3d(${x}px,${y}px,0)`; raf = on || Math.abs(tx - x) > .5 ? requestAnimationFrame(loop) : 0; };
    cpl.querySelectorAll('a').forEach(a => { a.addEventListener('pointerenter', () => { cim.src = IS(a.dataset.k); cpl.classList.add('on'); cpl.querySelectorAll('a').forEach(b => b.classList.toggle('dim', b !== a)); on = true; if (!raf) raf = requestAnimationFrame(loop); }); });
    cpl.addEventListener('pointermove', e => { const r = cpl.getBoundingClientRect(); tx = e.clientX - r.left + 24; ty = e.clientY - r.top - 90; });
    cpl.addEventListener('pointerleave', () => { cpl.classList.remove('on'); cpl.querySelectorAll('a').forEach(b => b.classList.remove('dim')); on = false; });
    // 11 spotlight
    const sp = art.querySelector('.spot');
    const sset = e => { const r = sp.getBoundingClientRect(); sp.style.setProperty('--x', (e.clientX - r.left) + 'px'); sp.style.setProperty('--y', (e.clientY - r.top) + 'px'); sp.classList.add('on'); };
    sp.addEventListener('pointermove', sset); sp.addEventListener('pointerdown', sset); sp.addEventListener('pointerleave', () => sp.classList.remove('on'));
    // 12 flipbook
    const fl = art.querySelector('.flip'), fims = [...fl.querySelectorAll('.fr img')], fn = fl.querySelector('.n'), ft = fl.querySelector('.t'), fb = fl.querySelector('.fb i');
    let last = -1;
    const fup = () => { if (!document.contains(fl)) return removeEventListener('scroll', fup); const r = fl.getBoundingClientRect(), tot = r.height - innerHeight, p = Math.max(0, Math.min(.9999, -r.top / Math.max(1, tot))), i = Math.floor(p * fims.length); fb.style.transform = `scaleX(${p})`; if (i === last) return; last = i; fims.forEach((m, j) => m.classList.toggle('on', j === i)); fn.textContent = `SHOT ${pad(i + 1)} / ${pad(fims.length)}`; ft.textContent = `00:${pad(Math.floor(SEQT[i]))} / 00:27`; };
    addEventListener('scroll', fup, { passive: true }); fup();
    // 13 hover video
    art.querySelectorAll('.hvp .hv').forEach(h => {
      const v = h.querySelector('video'), pl = h.querySelector('.pl'); let tk = 0;
      const tick = () => { if (v.duration) pl.style.transform = `scaleX(${v.currentTime / v.duration})`; tk = v.paused ? 0 : requestAnimationFrame(tick); };
      const play = () => { if (!v.src) v.src = v.dataset.src; v.play().then(() => { h.classList.add('on'); if (!tk) tk = requestAnimationFrame(tick); }).catch(() => {}); };
      const stop = () => { v.pause(); h.classList.remove('on'); };
      if (fine) { h.addEventListener('pointerenter', play); h.addEventListener('pointerleave', stop); }
      else { const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? play() : stop()), { threshold: .6 }); io.observe(h); }
    });
    // 14 title rise (반복)
    const tm = art.querySelector('.tmr');
    if (!calm) { tm.classList.add('pre'); const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) tm.classList.add('in'); else if (e.boundingClientRect.top > 0) tm.classList.remove('in'); }), { threshold: .5 }); io.observe(tm); }
    // 15 lens
    const ln = art.querySelector('.lens'), lz = ln.querySelector('.lz'), full = I('v4_vd_02');
    lz.style.backgroundImage = `url("${full}")`;
    const lset = e => { const r = ln.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height, Z = 2.6; lz.style.left = (e.clientX - r.left) + 'px'; lz.style.top = (e.clientY - r.top) + 'px'; lz.style.backgroundSize = `${r.width * Z}px ${r.height * Z}px`; lz.style.backgroundPosition = `${-(px * r.width * Z - 90)}px ${-(py * r.height * Z - 90)}px`; ln.classList.add('on'); };
    ln.addEventListener('pointermove', lset); ln.addEventListener('pointerdown', lset); ln.addEventListener('pointerleave', () => ln.classList.remove('on'));
    // 16 pinned horizontal
    const ph = art.querySelector('.phs'), pt = ph.querySelector('.pt'), pb = ph.querySelector('.pb i');
    const size = () => { ph.style.height = (innerHeight + Math.max(0, pt.scrollWidth - pt.parentElement.clientWidth)) + 'px'; };
    const pup = () => { if (!document.contains(ph)) { removeEventListener('scroll', pup); removeEventListener('resize', size); return; } const r = ph.getBoundingClientRect(), tot = r.height - innerHeight, p = Math.max(0, Math.min(1, -r.top / Math.max(1, tot))); pt.style.transform = `translate3d(${-p * Math.max(0, pt.scrollWidth - pt.parentElement.clientWidth)}px,0,0)`; pb.style.transform = `scaleX(${p})`; };
    addEventListener('scroll', pup, { passive: true }); addEventListener('resize', size); pt.querySelectorAll('img').forEach(i => i.addEventListener('load', () => { size(); pup(); }, { once: true })); size(); pup();
  }
  const chk = () => { const a = document.querySelector('#app article.lab:not(.x)'); if (a) build(a); };
  const st = () => { const a = document.getElementById('app'); if (!a) return; new MutationObserver(chk).observe(a, { childList: true, subtree: true }); chk(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', st); else st();
})();

/* Interaction Lab 추가 시안 2차 (17~) */
(function () {
  const AZ = 'https://cdn.jsdelivr.net/gh/leaf0751-lab/leaf-film-site@27f8cda8b4ab2ff24403e2592415748ef0533743/img/', AS = 'https://lyf-film-assets.figma.site/';
  const I = k => AZ + k + '.webp', IS = k => AZ + k + '_s.webp', VID = AS + 'vid/';
  const pad = n => String(n).padStart(2, '0');
  const sec = (n, t, d, inner, cls) => `<section class="lx lxx lx2 ${cls || ''}"><div class="lx-h"><span class="mono">${n}</span><h2>${t}</h2><p class="kr">${d}</p></div>${inner}</section>`;
  const W = [['SILENT', AS + 'img/t_silent.webp'], ['AZOR', AS + 'img/t_azor.webp'], ['MAX IN SPACE', IS('v4_mx_h')], ['SONY FX3', IS('v4_sy_h')], ['OAKLEY', IS('v4_ok_h')], ['VOIDER', IS('v4_vd_01')], ['McLAREN', IS('v4_mc_h')], ['UI LOOPING', IS('v4_ui_h')], ['LG OLED R', IS('v4_lg_h')]];
  function build(art) {
    art.classList.add('x2');
    const H = [];
    H.push(sec('17', 'Accordion Gallery', '가로로 놓인 좁은 띠 중 하나에 올리면 그 띠만 넓게 펼쳐져요. 작품 목록이나 샷 나열에.',
      `<div class="acc">${W.slice(2).map(([t, s]) => `<a href="javascript:void 0"><img src="${s}" alt=""><span class="mono">${t}</span></a>`).join('')}</div>`));
    H.push(sec('18', 'Hover Shot Scrub', '이미지 위에서 마우스를 좌우로 움직이면 그 영상의 샷이 순서대로 바뀌어요. 썸네일 하나로 영상 전체 미리보기.',
      `<div class="hss" style="aspect-ratio:16/9">${['v4_mx_01', 'v4_mx_02', 'v4_mx_03', 'v4_mx_04', 'v4_mx_05', 'v4_mx_06', 'v4_mx_07', 'v4_mx_08', 'v4_mx_09', 'v4_mx_10'].map((k, i) => `<img src="${IS(k)}" alt="" class="${i ? '' : 'on'}">`).join('')}<div class="tk">${Array.from({ length: 10 }, (_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div><span class="mono lb">MAX IN SPACE  ·  SHOT 01 / 10</span></div>`));
    H.push(sec('19', 'Clip-path Wipe Reveal', '스크롤로 화면에 들어오면 이미지가 가운데에서 바깥으로 열리듯 나타나요. 히어로 이미지 등장에.',
      `<div class="cpr" style="aspect-ratio:20/9"><img src="${IS('v4_mc_06')}" alt=""></div>`));
    H.push(sec('20', 'Scroll Zoom-out Hero', '스크롤하면 화면을 꽉 채운 이미지가 천천히 프레임 크기로 줄어들어요. 상세페이지 첫 화면에.',
      `<div class="szo"><div class="zs"><div class="zf"><img src="${I('v4_lg_06')}" alt=""></div><span class="mono">SCROLL</span></div></div>`));
    H.push(sec('21', 'Stacked Cards', '아래로 스크롤하면 카드가 한 장씩 위에 쌓여요. 앞 카드는 살짝 어두워져요. 단계별 과정 보여주기에.',
      `<div class="stk">${['v4_sy_02', 'v4_sy_05', 'v4_sy_08', 'v4_sy_11'].map((k, i) => `<figure style="--i:${i}"><img src="${IS(k)}" alt=""><figcaption class="mono">STEP ${pad(i + 1)}</figcaption></figure>`).join('')}</div>`));
    H.push(sec('22', 'Magnetic Play Button', '재생 버튼이 커서 쪽으로 살짝 끌려와요. 영상 위 재생 버튼에.',
      `<div class="mag" style="aspect-ratio:16/9"><img src="${IS('v4_ui_02')}" alt=""><button type="button" class="mb"><span>PLAY</span></button></div>`));
    H.push(sec('23', 'Grid Focus', '그리드에서 하나에 올리면 나머지는 흐려지고 어두워져요. WORK 목록이나 스틸 모음에.',
      `<div class="gfo">${W.map(([t, s]) => `<a href="javascript:void 0"><img src="${s}" alt=""><span class="mono">${t}</span></a>`).join('')}</div>`));
    H.push(sec('24', 'Text Scramble', '글자에 올리면 무작위 글자로 섞였다가 원래 글자로 맞춰져요. 메뉴, 라벨, 카테고리에.',
      `<div class="scr">${['SILENT', 'THE FALLEN DEITY : AZOR', 'MAX IN SPACE', 'SONY FX3', 'McLAREN'].map(t => `<a href="javascript:void 0" class="mono" data-t="${t}">${t}</a>`).join('')}</div>`));
    H.push(sec('25', 'Shutter Transition', '버튼을 누르면 검은 셔터가 위아래로 닫혔다 열리며 다음 이미지로 넘어가요. 페이지 전환이나 갤러리 넘기기에.',
      `<div class="shu" style="aspect-ratio:16/9">${['v4_lg_02', 'v4_lg_05', 'v4_lg_09'].map((k, i) => `<img src="${IS(k)}" alt="" class="${i ? '' : 'on'}">`).join('')}<i class="t"></i><i class="b"></i><button type="button" class="mono nx">NEXT →</button></div>`));
    H.push(sec('26', 'Velocity Skew', '빠르게 스크롤할수록 이미지 줄이 살짝 기울어졌다가 멈추면 돌아와요. 스타일프레임 나열에 생동감.',
      `<div class="vsk">${['v4_ok_01', 'v4_ok_03', 'v4_ok_05', 'v4_ok_07'].map(k => `<img src="${IS(k)}" alt="">`).join('')}</div>`));
    H.push(sec('27', 'Infinite Marquee', '작품 이름과 이미지가 끊김 없이 흘러가요. 마우스를 올리면 느려져요. 메인 하단이나 ABOUT에.',
      `<div class="mq"><div class="mt">${[0, 1].map(() => W.map(([t, s]) => `<span class="mi"><img src="${s}" alt=""><b>${t}</b></span>`).join('')).join('')}</div></div>`));
    H.push(sec('28', 'Chapter Progress', '스크롤 위치에 따라 왼쪽 목차의 현재 섹션이 밝아지고 선이 채워져요. 긴 상세페이지 길잡이.',
      `<div class="chp"><nav class="cn">${['OVERVIEW', 'CHARACTER', 'POST', 'CREDIT'].map((t, i) => `<a class="mono" data-i="${i}"><i></i>${pad(i + 1)}  ${t}</a>`).join('')}</nav><div class="cc">${['v4_vd_01', 'v4_vd_02', 'v4_vd_03', 'v4_mx_09'].map((k, i) => `<figure data-i="${i}"><img src="${IS(k)}" alt=""></figure>`).join('')}</div></div>`));
    H.push(sec('29', 'Color Sample Bar', '이미지에서 뽑은 대표 색 5개가 아래 막대로 보여요. 올리면 색 코드가 떠요. 룩뎁 · 그레이딩 설명에.',
      `<div class="csb"><div style="aspect-ratio:16/9"><img src="${IS('v4_mc_08')}" alt="" crossorigin="anonymous"></div><div class="sw"></div></div>`));
    H.push(sec('30', 'Hover Caption Slide', '이미지에 올리면 아래에서 정보 줄이 올라와요. 샷 설명, 툴, 시간 표시에.',
      `<div class="two hcs">${[['v4_sy_06', 'SHOT 06', 'Redshift · Volumetric', '00:09'], ['v4_sy_09', 'SHOT 09', 'Octane · Macro Lens', '00:15']].map(([k, a, b, c]) => `<figure><img src="${IS(k)}" alt=""><figcaption><span class="mono">${a}</span><span>${b}</span><span class="mono">${c}</span></figcaption></figure>`).join('')}</div>`));
    H.push(sec('31', 'Blur-to-Sharp Focus', '스크롤로 들어오는 동안 흐린 이미지가 초점이 맞듯 선명해져요. 카메라 포커스 느낌.',
      `<div class="bts" style="aspect-ratio:16/9"><img src="${IS('v4_sy_04')}" alt=""></div>`));
    H.push(sec('32', 'Split Screen Compare', '가운데 선 없이 마우스 위치로 왼쪽 · 오른쪽 이미지 비율이 바뀌어요. 두 컷 비교에.',
      `<div class="ssc" style="aspect-ratio:16/9"><div class="l"><img src="${IS('v4_mc_02')}" alt=""><span class="mono">SHOT A</span></div><div class="r"><img src="${IS('v4_mc_10')}" alt=""><span class="mono">SHOT B</span></div></div>`));
    art.insertAdjacentHTML('beforeend', H.join(''));
    init(art);
  }
  function init(art) {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const live = [];
    const onS = f => { live.push(f); };
    // 18 hover shot scrub
    const hs = art.querySelector('.hss'), hims = [...hs.querySelectorAll('img')], hti = [...hs.querySelectorAll('.tk i')], hlb = hs.querySelector('.lb');
    const hset = x => { const r = hs.getBoundingClientRect(), i = Math.max(0, Math.min(hims.length - 1, Math.floor((x - r.left) / r.width * hims.length))); hims.forEach((m, j) => m.classList.toggle('on', j === i)); hti.forEach((m, j) => m.classList.toggle('on', j === i)); hlb.textContent = `MAX IN SPACE  ·  SHOT ${pad(i + 1)} / ${pad(hims.length)}`; };
    hs.addEventListener('pointermove', e => hset(e.clientX)); hs.addEventListener('pointerdown', e => hset(e.clientX));
    // 19/31 reveal (반복)
    art.querySelectorAll('.cpr, .bts, .stk figure').forEach(el => { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) el.classList.add('in'); else if (e.boundingClientRect.top > 0) el.classList.remove('in'); }), { threshold: .3 }); io.observe(el); });
    // 20 zoom-out
    const sz = art.querySelector('.szo'), zf = sz.querySelector('.zf');
    onS(() => { const r = sz.getBoundingClientRect(), p = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - innerHeight))); zf.style.clipPath = `inset(${p * 14}% ${p * 18}% ${p * 14}% ${p * 18}%)`; zf.firstElementChild.style.transform = `scale(${1.15 - p * .15})`; });
    // 21 stacked: handled by css sticky; darken previous
    const sk = [...art.querySelectorAll('.stk figure')];
    onS(() => { sk.forEach((f, i) => { const n = sk[i + 1]; if (!n) return; const r = n.getBoundingClientRect(), t = Math.max(0, Math.min(1, 1 - (r.top - 120) / innerHeight)); f.style.filter = `brightness(${1 - t * .5})`; }); });
    // 22 magnetic
    const mg = art.querySelector('.mag'), mb = mg.querySelector('.mb');
    mg.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = mg.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2); mb.style.transform = `translate(${dx * .18}px,${dy * .18}px)`; });
    mg.addEventListener('pointerleave', () => mb.style.transform = '');
    // 24 scramble
    const CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·';
    art.querySelectorAll('.scr a').forEach(a => { let raf = 0; a.addEventListener('pointerenter', () => { const t = a.dataset.t, t0 = performance.now(); cancelAnimationFrame(raf); const step = now => { const p = (now - t0) / 450; a.textContent = t.split('').map((c, i) => c === ' ' ? ' ' : i < p * t.length ? c : CH[(Math.random() * CH.length) | 0]).join(''); if (p < 1) raf = requestAnimationFrame(step); else a.textContent = t; }; raf = requestAnimationFrame(step); }); });
    // 25 shutter
    const sh = art.querySelector('.shu'), sims = [...sh.querySelectorAll('img')]; let si = 0, busy = false;
    sh.querySelector('.nx').addEventListener('click', () => { if (busy) return; busy = true; sh.classList.add('close'); setTimeout(() => { sims[si].classList.remove('on'); si = (si + 1) % sims.length; sims[si].classList.add('on'); sh.classList.remove('close'); setTimeout(() => busy = false, 450); }, 420); });
    // 26 velocity skew
    const vs = art.querySelector('.vsk'); let ly = scrollY, sk2 = 0;
    onS(() => { const v = scrollY - ly; ly = scrollY; sk2 += (Math.max(-6, Math.min(6, v * .25)) - sk2) * .2; vs.style.transform = `skewY(${calm ? 0 : sk2.toFixed(2)}deg)`; });
    // 28 chapter
    const cn = [...art.querySelectorAll('.chp .cn a')], cf = [...art.querySelectorAll('.chp .cc figure')];
    onS(() => { let cur = -1; cf.forEach((f, i) => { const r = f.getBoundingClientRect(); if (r.top < innerHeight * .55) cur = i; }); cn.forEach((a, i) => { a.classList.toggle('on', i === cur); a.classList.toggle('done', i < cur); }); });
    cn.forEach((a, i) => a.addEventListener('click', () => { const y = cf[i].getBoundingClientRect().top + scrollY - 120; window.__lenis ? window.__lenis.scrollTo(y) : scrollTo({ top: y, behavior: 'smooth' }); }));
    // 29 color sample
    const cim = art.querySelector('.csb img'), sw = art.querySelector('.csb .sw');
    const samp = () => { try { const c = document.createElement('canvas'), w = 48, h = 27; c.width = w; c.height = h; const x = c.getContext('2d'); x.drawImage(cim, 0, 0, w, h); const d = x.getImageData(0, 0, w, h).data, buckets = {}; for (let i = 0; i < d.length; i += 4) { const k = [d[i] >> 5, d[i + 1] >> 5, d[i + 2] >> 5].join(','); (buckets[k] = buckets[k] || [0, 0, 0, 0]); buckets[k][0] += d[i]; buckets[k][1] += d[i + 1]; buckets[k][2] += d[i + 2]; buckets[k][3]++; } const top = Object.values(buckets).sort((a, b) => b[3] - a[3]).slice(0, 5); sw.innerHTML = top.map(([r, g, b, n]) => { const hx = '#' + [r, g, b].map(v => Math.round(v / n).toString(16).padStart(2, '0')).join(''); return `<i style="background:${hx};flex:${n}"><span class="mono">${hx.toUpperCase()}</span></i>`; }).join(''); } catch (e) { sw.innerHTML = ['#1a1410', '#3b2a1c', '#7a5634', '#c98a4a', '#e9d2b0'].map(h => `<i style="background:${h};flex:1"><span class="mono">${h.toUpperCase()}</span></i>`).join(''); } };
    if (cim.complete && cim.naturalWidth) samp(); else { cim.addEventListener('load', samp, { once: true }); cim.addEventListener('error', samp, { once: true }); }
    // 32 split compare
    const ss = art.querySelector('.ssc');
    ss.addEventListener('pointermove', e => { const r = ss.getBoundingClientRect(); ss.style.setProperty('--s', ((e.clientX - r.left) / r.width * 100) + '%'); });
    ss.addEventListener('pointerleave', () => ss.style.setProperty('--s', '50%'));
    // shared scroll loop
    let raf = 0; const tick = () => { raf = 0; if (!document.contains(art)) { removeEventListener('scroll', on); return; } live.forEach(f => f()); };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    addEventListener('scroll', on, { passive: true }); on();
    // velocity skew settle
    (function settle() { if (!document.contains(art)) return; if (Math.abs(sk2) > .01) { sk2 *= .85; vs.style.transform = `skewY(${sk2.toFixed(2)}deg)`; } requestAnimationFrame(settle); })();
  }
  const chk = () => { const a = document.querySelector('#app article.lab.x:not(.x2)'); if (a) build(a); };
  const st = () => { const a = document.getElementById('app'); if (!a) return; new MutationObserver(chk).observe(a, { childList: true, subtree: true }); chk(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', st); else st();
})();
