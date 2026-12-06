// Project content. Edit text/images here.
window.SITE = {
  name: 'Minsung Ji',
  email: 'leaf0751@gmail.com',
  links: { behance: 'https://www.behance.net/leaf5', instagram: 'https://www.instagram.com/leefy.creative', vimeo: '' },
  /* ===== 작품 목록 (WORKS) — 이 목록 하나로 사이트 전체가 만들어짐 =====
     공통 칸: slug(주소용 이름) · title · sub(부제)
     type: 'film' = 상세페이지 있는 작품(Vimeo) / 'clip' = 영상만(상세페이지 없음, vid/<slug>.mp4)
     ratio: 영상 가로/세로 비율 (1보다 작으면 세로영상 → 첫 화면에서 블러 배경)
     목록 순서 = WORK 페이지 순서. 첫 화면 순서·노출은 아래 home 에서 정함 */
  home: ['mclaren', 'silent', 'azor', 'max-in-space', 'sony-fx3', 'oakley-plantaris', 'ui', '3di'],
  works: [
    {
      slug: 'silent', tags: ['cinematic'], type: 'film', ratio: 426/180, title: 'SILENT', sub: '3D Cinematic Short Film · 2026', kind: 'Short Film',
      thumb: 't_silent', bg: 'bg_silent', hero: 's012_126', heroRatio: '2.39/1', film: 'WATCH FILM · 1:12', video: 'https://vimeo.com/1244675606',
      info: [['PERIOD', '약 6개월'], ['RUNTIME', '1:12 · 2.39:1 · 24fps'], ['ROLE', '2인 팀 프로젝트\n콘티 · 프리비즈 · 레이아웃 · 캐릭터 · 컴포지팅 · 사운드 담당\n기획 · 룩뎁 · 렌더 공동'], ['TOOLS', 'Cinema 4D · Octane · Redshift\nZBrush · Marvelous · Substance\nEmberGen · After Effects · Premiere']],
      sections: [
        { label: '01 — OVERVIEW', title: 'A World That Stopped Trusting', body: '전쟁과 혐오가 멈추지 않은 2055년, 그 세계가 도달한 결말을 그 안에서 태어난 한 사람의 시선으로 따라갑니다.', blocks: [
          { k: 'row', ratio: '2.4/1', items: [['s005_024', '']] },
          { k: 'cols', items: [['INTENT', '전쟁과 혐오가 멈추지 않는다면 세계는 어디에 닿을까. 그 끝의 선택은 한 사람의 광기가 아니라 우리가 만든 세계의 결과라는 질문.'], ['WORLD', '2055년, 전쟁은 일상이 되고 갈등은 데이터로만 기록된다. 누구도 서로를 믿지 않는, 스스로 멈출 수 없는 사회.'], ['STORY', '전쟁과 혐오 말고는 알지 못한 채 자란 주인공. 세계가 멈추지 않는다는 걸 깨닫고, 되돌릴 수 없는 선택을 한다.']] }] },
        { label: '02 — ROLE & COLLABORATION', title: 'One Film, End to End', body: '콘티부터 컴포지팅까지 맡았고, 새로운 툴과 방식을 팀과 공유하며 함께 정한 방향을 화면으로 완성했습니다.', blocks: [
          { k: 'parts', groups: [['MY PART', [['DIRECTION', '기획 · 콘티 · 프리비즈'], ['SCENE', '씬 빌딩 · 레이아웃 · 카메라'], ['CHARACTER', '캐릭터 · 모델링 · 텍스처'], ['LOOK & POST', '룩뎁 · 컴포지팅 · 사운드']]], ['WITH TEAM', [['LOOK · RENDER', '함께 정한 룩 방향 — 룩뎁 · 라이팅 · 렌더'], ['TEAMMATE', 'AI 스타일 프레임 · 더미 씬 · 일부 컷'], ['WORKFLOW', '씬 트래커로 컷마다 진행 공유 · 피드백']]]] },
          { k: 'feature', img: 's006_032', label: 'SCENE TRACKER', title: '씬 트래커를 직접 만들어 컷을 관리했습니다', text: 'MAIN · INSERT · AI를 합쳐 40여 컷을 2인이 병행하기 위해 컷마다 단계와 피드백을 기록하는 웹 트래커를 만들었습니다.\n\n01  PRE → PRD → REN → CMP → FIN 단계별 관리\n02  단계별 컷 수와 완성률로 남은 작업 확인\n03  컷마다 기준 톤 대비 밝기 · 채도 차이로 룩 일관성 유지' }] },
        { label: '03 — PRODUCTION', title: 'Built by Hand', body: '캐릭터 디자인부터 텍스처링, 주요 에셋 모델링까지 직접 제작했습니다.', blocks: [
          { k: 'row', label: '01  CHARACTER DESIGN', ratio: '2/3', items: [['h_c1_body', 'Body Sculpt · ZBrush'], ['h_c2_cloth', 'Cloth · Marvelous'], ['h_c3_final', 'Final']] },
          { k: 'row', label: 'ZBRUSH · FACE DETAIL', ratio: '16/9', items: [['h_f1_front', 'Face · Front'], ['h_f2_34', 'Face · 3/4']] },
          { k: 'row', label: '02  TEXTURE', ratio: '2/3', items: [['h_t1_cape', 'Cape · Substance'], ['h_t2_armor', 'Armor · Substance'], ['h_t3_skin', 'Skin · Substance']] },
          { k: 'row', label: '03  ASSET', ratio: '1/1', items: [['h_a1', '기계 팔'], ['h_a2', '마스크'], ['h_a3', '커넥터'], ['h_a4', '인젝터'], ['h_a5', '바이러스 키트'], ['h_a6', '바이러스 런처']] }] },
        { label: '04 — STORYBOARD', title: 'Storyboard First', body: '제작 전 26컷 스토리보드로 컷 순서 · 길이 · 감정선을 먼저 설계하고, 이 흐름을 기준으로 프리비즈와 렌더를 진행했습니다.', blocks: [
          { k: 'cols', items: [['ACT 1 · ESTABLISH', '01–12 · 12 cuts'], ['ACT 2 · BREAK', '13–21 · 9 cuts'], ['ACT 3 · REVEAL', '22–26 · 5 cuts']] },
          { k: 'row', ratio: '2.37/1', items: [['s008_068', ''], ['s008_072', ''], ['s008_074', '']] },
          { k: 'row', ratio: '2.37/1', items: [['s008_076', ''], ['s008_078', ''], ['s008_080', '']] }] },
        { label: '05 — PREVIZ · RENDER · COMP', title: 'Previz to Final', body: '프리비즈에서 카메라와 인물 배치를 먼저 확정하고, 렌더 패스를 컴포지팅에서 다듬어 최종 컷의 빛과 분위기를 완성했습니다.', blocks: [
          { k: 'row', label: 'CUT 01 — 오프닝 · 도시 스케일', ratio: '2.37/1', items: [['s009_088', '01 PREVIZ'], ['s009_090', '02 RENDER'], ['s009_092', '03 COMP · FINAL']] },
          { k: 'row', label: 'CUT 09 — 시설 진입 · 통로 끝 빛으로 시선 집중', ratio: '2.37/1', items: [['s009_094', '01 PREVIZ'], ['s009_096', '02 RENDER'], ['s009_098', '03 COMP · FINAL']] },
          { k: 'row', label: 'CUT 22 — 엔딩 · 추락한 잔해와 전장의 정적', ratio: '2.37/1', items: [['s009_100', '01 PREVIZ'], ['s009_102', '02 RENDER'], ['s009_104', '03 COMP · FINAL']] }] },
        { label: '06 — AI PIPELINE', title: '3D + AI, One Film', body: '3D로 비효율적인 컷은 AI로 만들고, 컴포지팅으로 3D 컷과 톤을 맞춰 하나의 영상으로 이었습니다.', blocks: [
          { k: 'stats', items: [['22', '3D MAIN'], ['14', '3D INSERT'], ['7', 'AI INSERT']] },
          { k: 'row', ratio: '2.37/1', items: [['s010_106', ''], ['s010_108', ''], ['s010_110', '']] },
          { k: 'row', ratio: '2.37/1', items: [['s010_112', ''], ['s010_114', ''], ['s010_116', '']] },
          { k: 'cols', items: [['WHY', '1~2초 감정 컷, 태아·곤충·바이오 조직 같은 마이크로 컷, 시위·생활 공간 회상 컷처럼 3D로 비효율적인 컷'], ['HOW', 'ComfyUI 생성 → 컬러 · 그레인 · 렌즈 매칭 → 3D 컷 사이 배치'], ['AI 티 지우기', '그레인 · 디포커스로 질감 통일, 무너진 프레임은 3D 요소로 보강, 3D 컷과 같은 그레이딩 · 렌즈값']] }] }
      ]
    },
    {
      slug: 'azor', tags: ['cinematic'], type: 'film', ratio: 240/426, title: 'THE FALLEN DEITY : AZOR', sub: 'Cinematic Card Character · 2026', kind: 'Pwnisher TOP 100',
      thumb: 't_azor', bg: 'bg_azor', vbg: 'v_azor', hero: 's014_142', heroRatio: '16/9', film: 'WATCH FILM · 0:05', video: 'https://vimeo.com/1244671665', behance: '', extra: [['Pwnisher Challenge', 'https://www.youtube.com/watch?v=MbNGuD7mCVw&t=423s']],
      info: [['PERIOD', '약 2~3주'], ['RUNTIME', '5s · Vertical 4K'], ['ROLE', '개인 작업 · 전 과정'], ['AWARD', 'Pwnisher Challenge\nTOP 100 (2026.08)'], ['TOOLS', 'C4D · Octane · ZBrush\nMarvelous · Substance\nEmberGen · After Effects']],
      sections: [
        { label: '01 — PLANNING & DIRECTION', title: 'The Fallen Deity', body: '봉인된 칼을 뽑으며 힘을 되찾는 캐릭터를 기획했습니다. 5초 안에 정적인 상태에서 각성까지의 변화가 보이도록 구성했습니다.', blocks: [
          { k: 'cols', items: [['PWNISHER 13TH COMMUNITY CHALLENGE — GAUNTLET OF GODS', 'Pwnisher가 주최하는 글로벌 3D 커뮤니티 챌린지. 같은 템플릿 안에서 챔피언 캐릭터와 5초 카드 애니메이션을 제작합니다.']] },
          { k: 'cols', label: 'DIRECTION — 빛과 지형, FX가 등장하는 타이밍을 구간별로 나눠 배치했습니다.', items: [['01 · 0.0 — 1.9s  ESTABLISH', '무채색과 위에서 떨어지는 빛만으로 정적인 상태를 먼저 설정'], ['02 · 1.9 — 2.5s  BREAK', '지반이 부서지며 마그마가 드러나는 지점. 색이 처음 들어옴'], ['03 · 2.5 — 5.0s  REVEAL', '카드 프레임으로 전환하고 화염 FX로 마무리']] },
          { k: 'refList', label: 'REFERENCE', img: 'az_ref', items: [['HORNS', '뿔 실루엣과 형태'], ['OUTFIT & CLOTH', '찢어진 천, 망토의 흐름'], ['HALO', '등 뒤 불 고리 — 각성 표시'], ['ENVIRONMENT', '지하 신전, 석조 공간'], ['LIGHTING', '위에서 떨어지는 단일 광원']] }] },
        { label: '02 — PRODUCTION', title: 'Built by Hand', body: '챔피언 캐릭터를 직접 스컬핑하고, 의상 · 텍스처 · 화염 FX까지 제작했습니다.', blocks: [
          { k: 'row', label: '01  CHARACTER', ratio: '2/3', items: [['az_c1', 'Face Sculpt · ZBrush'], ['az_c2', 'Body Detail · ZBrush'], ['az_c3', 'Cloth · Marvelous']] },
          { k: 'row', label: '02  TEXTURE', ratio: '2/3', items: [['az_t1', 'Body · Substance'], ['az_t2', 'Cloth · Substance'], ['az_t3', 'Sword · Substance']] },
          { k: 'row', label: '03  FX', ratio: '1.9/1', items: [['az_f1', 'Fire FX · EmberGen'], ['az_f2', '']] },
          { k: 'row', label: '04  TURNAROUND', ratio: '1.25/1', items: [['az_r1', 'Front'], ['az_r2', 'Side'], ['az_r3', 'Back']] }] },
        { label: '03 — STORYBOARD', title: 'Timing First', body: '작업 전 캐릭터 동작과 타이밍을 스케치 영상으로 먼저 정리했습니다.', blocks: [
          { k: 'row', ratio: '3/4', items: [['az_s1', 'C01 0.0—0.6s · ESTABLISH\n사슬에 묶여 웅크린 정지 상태'], ['az_s2', 'C02 0.6—1.4s · ESTABLISH\n무릎 꿇은 사슬을 끊는다'], ['az_s3', 'C03 1.4—2.2s · BREAK\n칼을 쥐고 일어선다'], ['az_s4', 'C04 2.2—3.0s · REVEAL\n칼을 뽑아 폭주'], ['az_s5', 'C05 3.0—5.0s · REVEAL\n카드 프레임 안 마무리 포즈']] }] },
        { label: '04 — LAYOUT → COMP', title: 'Fixed Camera, Designed Space', body: '카메라와 캐릭터 동작은 고정된 조건이었습니다. 바꿀 수 있는 것은 프레임 안의 공간뿐이었습니다.', blocks: [
          { k: 'row', ratio: '9/16', items: [['az_l1', '01 GIVEN\n챌린지 제공 템플릿 — 카메라 · 동작 고정'], ['az_l2', '02 LAYOUT\n에셋을 파트별 컬러로 나눠 배치'], ['az_l3', '03 BASE TONE\n어둠 속 기본 톤 설정'], ['az_l4', '04 EMISSION\n캐릭터 · 마그마 발광 추가'], ['az_l5', '05 FINAL\n카드 프레임까지 최종 합성']] }] }
      ]
    },
    {
      slug: 'max-in-space', tags: ['character'], type: 'film', ratio: 426/240, title: 'MAX IN SPACE', sub: '3D Character Animation · 2025', kind: '3D Character Animation',
      thumb: 't_max', bg: 'bg_max', hero: 's020_206', heroRatio: '16/9', film: 'WATCH FILM · 0:33', video: 'https://vimeo.com/1139815821', behance: 'https://www.behance.net/gallery/239133727/MAX-IN-SPACE',
      info: [['PERIOD', '약 1개월'], ['RUNTIME', '33s · 16:9 FHD'], ['ROLE', '개인 작업 · 전 과정'], ['TOOLS', 'Cinema 4D · Redshift · Substance\nAfter Effects · Premiere · Photoshop']],
      sections: [
        { label: '01 — PLANNING', title: 'Lost in Zero Gravity', body: '우주선 사고로 무중력에 던져진 MAX — 당황한 캐릭터의 표정과 몸짓만으로 상황을 전달하는 33초 단편을 기획했습니다.', blocks: [
          { k: 'cols', items: [['01  무중력 슬랩스틱', '유쾌한 우주비행사가 우주선 사고로 무중력에 던져지는 33초 단편'], ['02  표정으로 읽히는 캐릭터', '큰 수염 · 둥근 실루엣 · 과장된 표정으로 대사 없이 감정이 바로 전달되게'], ['03  하나의 공간, 다양한 앵글', '좁은 우주선 내부 하나로 공간을 한정하고 카메라 거리와 앵글 변화에 집중']] },
          { k: 'row', ratio: '16/9', items: [['s023_232', ''], ['s023_234', ''], ['s023_236', '']] }] },
        { label: '02 — WORK PROCESS', title: 'Character Build', body: '헤어 그루밍부터 UV · 텍스처, 턴어라운드까지 MAX를 직접 만들었습니다.', blocks: [
          { k: 'row', label: '01  HAIR GROOMING', ratio: '1/2', items: [['mx_1', '수염 · 헤어 그루밍\n베이스 모델 위에 수염과 머리카락을 직접 심어 캐릭터의 인상을 완성'], ['mx_2', '']] },
          { k: 'row', label: '02  UV · TEXTURE', ratio: '1/2', items: [['mx_3', 'UV와 텍스처\nUV를 펼치고 Substance로 슈트 · 패치 디테일까지 페인팅'], ['mx_4', '']] },
          { k: 'row', label: '03  TURNAROUND', ratio: '1/2', items: [['mx_5', '완성 캐릭터\n정면 · 후면 턴어라운드로 실루엣과 비율을 최종 확인'], ['mx_6', '']] }] },
        { label: '03 — STILLS', title: 'Frames from the Film', body: '', blocks: [
          { k: 'row', ratio: '16/9', items: [['s024_238', ''], ['s024_240', '']] },
          { k: 'row', ratio: '16/9', items: [['s024_242', ''], ['s024_244', '']] }] }
      ]
    },
    {
      slug: 'sony-fx3', tags: ['product'], type: 'film', ratio: 426/240, title: 'SONY FX3', sub: '3D Product Film · 2025', kind: '3D Product Film',
      thumb: 't_sony', bg: 'bg_sony', hero: 's025_246', heroRatio: '16/9', film: 'WATCH FILM · 0:27', video: 'https://vimeo.com/1105013649', behance: 'https://www.behance.net/gallery/231302587/Sony-FX3',
      info: [['PERIOD', '약 2주'], ['RUNTIME', '27s · 16:9 FHD'], ['ROLE', '개인 작업 · 전 과정'], ['TOOLS', 'Cinema 4D · Redshift · Substance\nAfter Effects · Premiere · Photoshop']],
      sections: [
        { label: '01 — PLANNING', title: 'Light Reveals the Form', body: '빛이 바디 → REC → 렌즈 → 센서 순서로 형태를 드러내도록, 15컷 · 648프레임을 먼저 설계했습니다. 블랙 · 그레이 베이스에 블루 하이라이트로 시네마 라인의 정밀함을 강조했습니다.', blocks: [
          { k: 'row', ratio: '1/1', round: true, items: [['sy_p1', '01  바디\n검은 공간에서 빛이 먼저 바디 윤곽을 드러냄'], ['sy_p2', '02  REC\n빛이 REC 버튼에 닿으며 촬영의 시작을 알림'], ['sy_p3', '03  렌즈\n조리개를 정면으로 잡아 시선을 렌즈에 집중'], ['sy_p4', '04  센서\n렌즈를 지난 빛이 풀프레임 센서에 닿는 순간']] }] },
        { label: '02 — WORK PROCESS', title: 'Same Camera, Two Stages', body: '클레이 렌더로 잡은 카메라 · 구도를 최종 렌더까지 그대로 유지하고, 재질과 빛만 더했습니다.', blocks: [
          { k: 'row', label: 'CLAY', ratio: '1.38/1', items: [['sy_c1', ''], ['sy_c2', ''], ['sy_c3', ''], ['sy_c4', '']] },
          { k: 'row', label: '↓  FINAL', ratio: '1.38/1', items: [['sy_f1', 'SHOT 01\n정면 중앙 구도로 제품 첫 등장'], ['sy_f2', 'SHOT 03\n상단 로고를 사선으로 훑는 앵글'], ['sy_f3', 'SHOT 05\n다이얼 탑뷰 — 회전 동선 확정'], ['sy_f4', 'SHOT 09\n바디 · 렌즈 분리 — 간격 · 사선 유지']] }] },
        { label: '03 — STILLS', title: 'Frames from the Film', body: '', blocks: [
          { k: 'row', ratio: '16/9', items: [['s028_276', ''], ['s028_278', '']] },
          { k: 'row', ratio: '16/9', items: [['s028_280', ''], ['s028_282', '']] }] }
      ]
    },
    {
      slug: 'oakley-plantaris', tags: ['product'], type: 'film', ratio: 240/300, title: 'OAKLEY PLANTARIS', sub: '3D Product Film · 2025', kind: '3D Product Film',
      thumb: 't_oakley', bg: 'bg_oakley', vbg: 'v_oakley', hero: 's032_310', heroRatio: '16/9', film: 'WATCH FILM · 0:18', video: 'https://vimeo.com/1120595898', behance: 'https://www.behance.net/gallery/235070985/OAKLEY-PLANTARIS',
      info: [['PERIOD', '약 2주'], ['RUNTIME', '18s · 1080×1350'], ['ROLE', '개인 작업 · 전 과정'], ['TOOLS', 'Cinema 4D · Redshift\nPremiere · Photoshop · After Effects']],
      sections: [
        { label: '01 — OVERVIEW', title: 'Concept & Shot Plan', body: '극한의 화성 환경 속, 모래 폭풍과 파편이 충돌해도 흔들림 없이 선명한 시야를 지키는 고글 — 이 한 줄을 5개의 샷으로 나눠 설계했습니다.', blocks: [
          { k: 'row', ratio: '2/3', capsule: true, items: [['s030_292', '#1 FULL SHOT · 환경과 분위기\n붉은 사막의 모래 속에서 고글의 윤곽이 서서히 드러난다'], ['s032_310', '#2 MEDIUM SHOT · 내구성\n고글이 모래와 파편을 밀치며 공중으로 튀어 오른다'], ['s033_314', '#3 DETAIL SHOT · 렌즈 기능\n파티클이 모여 광학 필터가 활성화된다'], ['s033_316', '#4 DETAIL SHOT · 착용감\n곡선형 템플 팁이 드러나며 로테이션'], ['s033_318', '#5 FULL SHOT · 안정적 마무리\n달리 아웃, 고글이 착지하고 파편이 가라앉으며 로고 엔딩']] },
          { k: 'cols', items: [['FORMAT', '1080×1350 세로 · 10초 내외'], ['TONE', '화이트 · 그린 — 차가운 톤'], ['LIGHTING', '고보 라이팅 · 강한 대비와 그림자'], ['SOUND', 'SFX 위주']] }] },
        { label: '02 — STILLS', title: 'Frames from the Film', body: '', blocks: [
          { k: 'row', ratio: '4/5', items: [['s032_308', ''], ['s032_312', ''], ['s033_318', '']] }] }
      ]
    },
    {
      slug: 'voider', tags: ['character'], type: 'film', ratio: 16/9, title: 'VOIDER', sub: 'MetaHuman Character & Poster · 2025', kind: 'MetaHuman Character & Poster',
      thumb: 's037_360', bg: 's034_320', vbg: 's034_320', bgGray: true, hero: 's034_320', heroRatio: '16/9', film: '', video: '',
      info: [['PERIOD', '약 2주'], ['FORMAT', 'Character · Key Visual Still'], ['ROLE', '개인 작업 · 전 과정'], ['TOOLS', 'Unreal Engine · Substance\nCinema 4D · Photoshop · Marvelous']],
      sections: [
        { label: '01 — CHARACTER BUILD', title: 'MetaHuman & Texturing', body: '메타휴먼으로 얼굴을 만들고, 마블러스로 제작한 의상을 가져와 섭스턴스에서 텍스처링했습니다.', blocks: [
          { k: 'row', label: '00  AI REF', ratio: '7/8', items: [['vo_a1', ''], ['vo_a2', ''], ['vo_a3', '']] },
          { k: 'row', label: '01  METAHUMAN', ratio: '1/1', items: [['vo_m1', 'Face · Front'], ['vo_m2', 'Face · Side']] },
          { k: 'row', label: '02  CLOTH  ·  03  TEXTURE', ratio: '4/5', items: [['vo_cl', 'Cloth · Marvelous'], ['vo_tx', 'Outfit · Substance']] },
          { k: 'row', ratio: '1/1', items: [['vo_h1', 'Skin · Substance'], ['vo_h2', 'Skin UV']] },
          { k: 'row', label: '04  RENDER', ratio: '1/1', items: [['vo_r1', ''], ['vo_r2', '']] }] },
        { label: '02 — LIGHTING · COMPOSITE', title: 'Lighting to Still', body: '언리얼에서 캐릭터 · 의상을 고화질 3D로 라이팅 렌더한 뒤, 배경과 오브젝트를 합성해 스틸컷으로 완성했습니다.', blocks: [
          { k: 'row', ratio: '5/12', items: [['vo_l1', 'SHOT A · HOOD\n01 Lighting Render'], ['vo_l2', '→\n02 Composite Still'], ['vo_l3', 'SHOT B · SIDE RIFLE\n01 Lighting Render'], ['vo_l4', '→\n02 Composite Still'], ['vo_l5', 'SHOT C · KNEELING\n01 Lighting Render'], ['vo_l6', '→\n02 Composite Still']] }] },
        { label: '03 — FINAL', title: 'Key Visuals', body: '', blocks: [
          { k: 'row', ratio: '4/5', items: [['s037_360', ''], ['s037_362', ''], ['s037_364', '']] }] }
      ]
    },
    { slug: 'ui', tags: ['motion'], type: 'clip', ratio: 16/9, title: 'UI LOOPING', sub: 'Figma UI Motion · Loop' },
    { slug: '3di', tags: ['product'], type: 'clip', ratio: 16/9, title: 'LG SIGNATURE OLED R', sub: '3D Motion' },
    { slug: 'mclaren', tags: ['product', 'cinematic'], type: 'clip', ratio: 16/9, title: 'AI PROJECT — McLAREN', sub: '3D × AI' }
  ]
};
