export type SupportedLanguage = 'ko' | 'en';

export interface LanguageOption {
  code: SupportedLanguage;
  name: string;
  nativeName: string;
  keywords: string[];
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  {
    code: 'ko',
    name: 'Korean',
    nativeName: '한국어',
    keywords: ['한국어', 'korean', 'ko', '한글', '국어'],
  },
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    keywords: ['english', 'en', '영어', '영문'],
  },
];

export function filterLanguages(
  query: string,
  list: LanguageOption[] = SUPPORTED_LANGUAGES
): LanguageOption[] {
  const clean = query.trim().toLowerCase();
  if (!clean) return list;
  return list.filter((lang) => {
    if (lang.code.toLowerCase().includes(clean)) return true;
    if (lang.name.toLowerCase().includes(clean)) return true;
    if (lang.nativeName.toLowerCase().includes(clean)) return true;
    return lang.keywords.some((kw) => kw.toLowerCase().includes(clean));
  });
}

export const translations = {
  ko: {
    siteTitle: '온말 Onmal — 공식 홈페이지',
    nav: {
      brandHomeAria: '온말 Onmal 홈으로 이동',
      iconAlt: '온말 공식 앱 아이콘',
      features: '제품 소개',
      howItWorks: '작동 방식',
      screenshots: '공식 화면',
      development: '개발 현황',
      faq: '자주 묻는 질문',
      video: '소개 영상',
      steam: 'Steam',
      discord: 'Discord',
      selectLanguage: '사이트 언어 선택',
      openMenu: '메뉴 열기',
      closeMenu: '메뉴 닫기',
      skip: '본문으로 건너뛰기',
      langGroup: '사이트 언어',
      primary: '주요 메뉴',
    },
    hero: {
      statusBadge: 'Windows 11 64비트 전용 · 개발·테스트 중',
      headline: '게임 대화를,\n내 언어 자막으로.',
      supporting: '팀원의 음성과 스토리 대사를 내 PC의 AI가 번역 자막으로 만들어, 읽을 수 있게 돕는 Windows 앱.',
      ctaSteam: 'Steam에서 Playtest 참여',
      ctaDiscord: 'Discord 커뮤니티',
      unreleasedNotice: 'Steam Playtest 참여 가능 · 현재 기본 빌드 0.6.0 · 정식 출시 미정 (2026-12-05 확인)',
      heroImageCaption: '온말 공식 앱 화면 (Windows 0.2.3 앱 화면) — 번역할 소리와 언어를 고르고 시작하는 통역 화면',
      inspectFullSize: '원본 비율 크게 보기',
      themeSwitchDark: '통역 화면',
      themeSwitchIvory: '설정 화면',
      heardLabel: '들린 말',
      captionLabel: '내 자막',
      statusListLabel: '현재 상태',
    },
    features: {
      kicker: 'PRODUCT OVERVIEW · 핵심 기능',
      title: '게임의 맥락에 맞춘 네 가지 대화 보조 기능',
      subtitle:
        '과장된 연출이나 복잡한 설정 없이, 게임 소리와 대사를 읽을 수 있는 자막으로 차분하게 전달합니다.',
      items: [
        {
          num: '01',
          title: '한국어↔영어와 여러 언어 오프라인 번역',
          meta: '내 PC 로컬 처리 · 별도 서버 전송 없음',
          desc: '번역은 외부 클라우드 연결 없이 내 PC 안에서 직접 처리합니다. 0.1.1부터 영어→한국어는 Marian, 한국어→영어와 다른 언어는 새 번역 모델 Hy-MT2가 맡습니다.',
        },
        {
          num: '02',
          title: '팀 음성·스토리 모드',
          meta: '상황별 용어집 전환 · 콜아웃 보존을 도움',
          desc: '팀 음성 채팅에서는 게임 용어집이 B 사이트 같은 전술 콜아웃의 보존을 돕고, 스토리 대사에서는 용어집을 기본으로 끕니다. 실제 게임에서 얼마나 잘 지켜지는지는 아직 확인 중이며, 인식·번역 결과에는 오류가 생길 수 있습니다.',
        },
        {
          num: '03',
          title: '자막 크기·위치·배경 조절',
          meta: '화면 간섭 최소화 · 가독성 맞춤 설정',
          desc: '플레이 중인 게임 UI와 시야를 가리지 않도록 자막 창의 크기, 표시 위치, 배경 스타일을 환경에 맞게 조절할 수 있습니다.',
        },
        {
          num: '04',
          title: '번역 읽어 주기·게임 중 HUD (선택)',
          meta: '목소리 9가지 · 내 헤드셋에서만 · 작은 상태 알약',
          desc: '다른 언어로 말한 팀원의 번역 자막을 내 언어 목소리로 읽어 줍니다(기본 꺼짐, 욕설은 읽지 않음). 소리는 내 헤드셋에서만 나고 누구에게도 보내지 않습니다. 게임 화면 옆 작은 HUD로 듣는 중인지, 언어 방향, 방금 말한 팀원을 바로 보여 줍니다.',
        },
      ],
      localProcessingLabel: '데이터 및 번역 처리 구조',
      localProcessingExact:
        '자막은 내 PC에 설치된 AI 음성 인식·번역 모델이 자동으로 만들며 틀릴 수 있습니다. 음성과 자막은 외부 AI 서비스로 보내지 않습니다. 단, 선택 기능인 클라우드 음성 인식(실험, 기본 꺼짐)을 직접 켜면 말이 끝난 부분의 소리만 Cloudflare로 보내 글자로 받으며 저장하지 않습니다.',
      localProcessingSub:
        '음성 인식과 번역 모델은 패키지에 포함됩니다. 0.6.0의 번역 읽어 주기 목소리도 내 PC에서 처리합니다. 개인 API 번역과 마이크로 번역 보내기는 없습니다. Steam 설치·업데이트에는 인터넷이 필요합니다.',
      scopeLabel: '지원 범위 안내',
      scopeText:
        '온말은 모든 게임에서의 완벽한 동작, 100% 번역 정확도, 지연 없는 실시간 처리(Zero Latency), 특정 FPS 보장이나 검증 완료된 하드웨어 성능을 약속하지 않습니다. 실제 환경에서 하나씩 검증하며 다듬고 있는 보조 도구입니다.',
    },
    howItWorks: {
      kicker: 'HOW IT WORKS · 작동 흐름',
      title: '듣는 소리 선택 → 언어 선택 → 시작',
      subtitle:
        'Steam Playtest에 참여해 설치한 뒤 사용하는 기본 흐름입니다. 먼저 소리 출력과 언어·모델 준비 상태를 확인하세요.',
      flowSummary: '듣는 소리 선택 → 언어 선택 → 시작',
      steps: [
        {
          num: '01',
          title: '듣는 소리 선택',
          uiLabel: '소리 가져올 곳 · 음성 앱 선택 (예: Discord)',
          desc: '앱별 소리, 컴퓨터 소리 전체 또는 출력 장치 중 목적에 맞는 소스를 고릅니다. 한 프로세스에 섞인 게임 소리와 팀 음성은 자동 분리되지 않습니다.',
          screenshotId: 3,
        },
        {
          num: '02',
          title: '언어 선택',
          uiLabel: '상대가 말하는 언어 → 번역할 언어',
          desc: '상대방이나 게임이 말하는 듣는 언어와 화면에 표시할 자막 언어를 고르고, 팀 음성 채팅 또는 스토리 대사 모드를 선택합니다.',
          screenshotId: 1,
        },
        {
          num: '03',
          title: '시작',
          uiLabel: '시작 버튼 · 자막 표시',
          desc: '시작을 누른 뒤 자막과 소스 상태를 확인합니다. 자막이 없으면 소리 출력·입력 소스·듣는 언어·모델 상태부터 확인하고, 도움말이나 Discord로 알려주세요.',
          screenshotId: 2,
        },
      ],
      viewCapture: '공식 앱 화면 크게 보기',
      staticNotice: '화면은 2026-11-22 Windows에서 앱의 화면 촬영 기능으로 찍은 0.2.3 화면이며, 자막은 예시 문장입니다. 실제 음성·통역 품질 검증은 별도입니다.',
    },
    gallery: {
      kicker: 'SCREENSHOT GALLERY · Windows 0.2.3 앱 화면',
      title: '온말 공식 앱 화면',
      subtitle:
        '2026-11-22 Windows에서 앱의 화면 촬영 기능으로 찍은 0.2.3 화면(기본 모양 한국 전통)을 원본 비율로 보여드립니다. 자막은 예시 문장이며, 화면이 실제 음성·성능 검증 결과를 뜻하지는 않습니다.',
      openLightbox: '원본 비율로 확대',
      closeLightbox: '닫기 (Esc)',
      prev: '이전 스크린샷',
      next: '다음 스크린샷',
      zoomHint: '키보드 좌우 방향키(←/→)로 이동하거나 Esc 키로 닫을 수 있습니다.',
      counterLabel: '스크린샷',
    },
    development: {
      kicker: 'DEVELOPMENT STATUS · 개발 현황',
      title: '현재 개발 및 검증 상태 안내',
      versionStatus: 'Playtest 0.6.0 공개 중',
      releaseDateStatus: '정식 출시 미정 · 앞서 해보기 예정',
      playtestStatus: 'Steam Playtest 참여 가능',
      leadParagraph:
        '무료·비수익 운영을 목표로 준비 중입니다. 2026-11-20 확인 기준 Steam 상점 페이지에서 Playtest에 참여할 수 있으며, 2026-12-05부터 기본 빌드는 0.6.0입니다. 실제 게임에서의 음성·통역 품질은 아직 확인 중입니다.',
      specs: [
        {
          label: '공개 대상',
          value: 'Windows 11 64비트 우선',
          detail: '온말은 Windows 전용입니다. 0.1.1에서 Mac 앱 코드를 정리했고 Mac 판은 제공하지 않습니다.',
        },
        {
          label: 'PC 사양 (0.1.1 실측 기준)',
          value: '최소: 4코어 CPU(AVX2), RAM 8GB · 권장: 6코어, RAM 16GB, VRAM 8GB GPU',
          detail: '앱의 품질 단계 기준입니다. 최소는 GPU 없이 CPU로 돌아가고 번역이 문장당 약 2초 걸릴 수 있습니다. 권장·최고는 Vulkan GPU를 쓰며, 2026-11-21 한 대의 PC(RTX 4060 8GB)에서 그래픽 메모리 약 2.2~2.5GB, 시스템 메모리 약 2.8~3.6GB를 썼습니다. 게임과 함께 쓰면 게임 요구량에 VRAM 약 2.5GB, RAM 약 4GB를 더해 주세요. 설치 크기는 약 4.6GB입니다.',
        },
        {
          label: '현재 Playtest 빌드',
          value: '기본 0.6.0 (Build 27165051)',
          detail: '2026-11-29부터 Steam Playtest 기본 브랜치의 빌드입니다. 그전 기본 빌드는 0.2.7(Build 27005447), 0.2.6(Build 26893260), 0.2.4(Build 26847945), 0.2.0 업데이트(Build 26841016), 0.2.0(Build 26832610), 0.1.1(Build 26830031), 0.1.0(Build 26823802)이었습니다. 본편은 아직 출시되지 않았습니다.',
        },
        {
          label: '자동 검사 보고 (0.0.8)',
          value: '회귀 검사 2,606개 통과',
          detail: 'Steam 상점에 공개한 0.0.8 자동 검사 결과입니다. 실제 Windows 실행·음성·성능 결과와 구분합니다.',
        },
        {
          label: '남은 검증',
          value: '실제 Windows 음성·통역·게임 성능 미완료',
          detail: '실제 기기와 클린 Steam 설치, 음성 인식·통역 품질, 게임 성능 영향을 확인해야 합니다. 속도·정확도·안티치트 호환을 보장하지 않습니다.',
        },
        {
          label: '0.6.0·0.5.0·0.4.0에서 달라진 점',
          value: 'Playtest에서 받을 수 있음',
          detail: '2026-12-05 0.6.0: 다른 언어로 말한 팀원의 번역 자막을 내 언어로 읽어 줍니다(목소리 9가지, 기본 꺼짐, 설정 > 소리·Alt+Shift+V·트레이에서 켜고 끔, 소리는 내 헤드셋에서만 나고 욕설은 읽지 않음). 그래픽카드에 여유가 있으면 사람 같은 목소리(Qwen3-TTS), 모자라면 가벼운 목소리(Supertonic 3)로 자동으로 고릅니다. 게임 화면 왼쪽 가운데에 작은 HUD(듣는 중·언어 방향·방금 말한 팀원 색·읽어 주기 목소리·가벼운 모드)가 생겼고, 자막 띠는 먹색 바탕에 단청 줄과 금색 테두리로 바뀌었습니다. 한국어는 말하는 동안 글자가 0.3초마다 바로 이어지고, 배그·발로란트 단어와 짧은 콜아웃을 더 정확하게 옮깁니다. 클라우드 음성 인식은 처음 실행할 때(쓰던 분은 업데이트 뒤 한 번) 따로 묻고 동의한 경우에만 켜집니다. Steam 친구 음성방은 뺐습니다. 같은 날 0.5.0: 앱을 Steam으로 켜면 언어·자막 모양·단축키·게임별 설정과 내 용어집이 Steam 클라우드에 저장되어 다른 PC에서도 이어집니다(오디오 장치·품질 단계·동의 기록·음성·자막은 보내지 않고, 설정 > 개인정보에서 끌 수 있음, 개인정보 처리방침 5장). 게임마다 쓰던 언어와 자막 위치를 기억하고, 자막이 사라진 뒤 Alt+L로 방금 3줄을 다시 볼 수 있습니다. 트레이에서 잘못 들은 말을 바로 고치면 다음부터 맞게 나오고, Alt+Shift+T로 내 말을 번역해 클립보드에 복사할 수 있습니다(게임에 대신 입력하지 않음). 번역 엔진을 Hy-MT3로 바꿨고(온말 게임 채팅 시험 24개 방향 중 23개 점수가 올라감), 같은 사람이 방금 한 말을 참고해 짧은 말을 더 정확히 옮기며, 말 전체가 용어집에 있으면 바로 띄웁니다. 게임 중에는 번역 엔진도 그래픽카드를 게임에 먼저 양보하고, \'최고\'에서 자막이 밀리면 잠시 작은 인식 모델로 내려 따라잡습니다. 0.4.1의 "중간 자막 언제나 표시"도 들어 있습니다. 2026-12-03 0.4.0: 새로 설치하면 \'자동\' 통역 품질이 기본입니다. 그래픽 메모리에 따라 \'최소\'나 \'권장\'처럼 동작하고, 직접 고른 단계가 항상 우선이며 쓰던 설정은 그대로입니다. 말하는 중간 자막은 켜기/끄기 두 가지로 정리했고(꺼도 완성된 자막은 보입니다), 게임 부담이 커도 켜 둔 중간 자막을 끄지 않고 4초마다 새로 보여 줍니다. 말하는 도중 상황을 바꿔도 그 말은 처음 상황대로 번역합니다. 시작 화면은 약 1초로 줄었고, 좁은 창에서 \'듣는 언어\' 이름이 잘리던 문제를 고쳤습니다. 같은 날 0.3.1: 앱 아이콘과 시작 화면 로고가 먹 붓글씨 로고로 바뀌었고, 앱의 홈페이지·인스타그램 버튼이 새 온불(ONBUL) 페이지로 열립니다. 시험 브랜치에서 첫 화면에서 멈추던 문제도 고쳤습니다. 통역 기능과 개인정보 처리는 그대로입니다. 2026-11-30 0.3.0: 게임 효과음·잡음에서 나온 엉뚱한 자막(헛자막)을 거르고, 게임이 화면 앞에 있으면 그 게임 소리만 받아씁니다(설정 > 성능에서 끌 수 있음). \'권장\'에서도 말하는 도중에 중간 자막이 뜨고, 한국어 게임 말을 다른 언어로 옮길 때 뜻을 풀어 번역합니다. 왼쪽 메뉴를 통역·설정·안내 3개로 줄였고 자막은 끌어서 원하는 자리에 놓습니다. Steam 친구 음성방 초대가 실제로 도착하게 고쳤고 친구 목록에 검색 칸이 생겼습니다. 2026-11-29 0.2.8: 한국어 자막에서 "삼배율"은 "3배율", "두 시 방향"은 "2시 방향", "이백 미터"는 "200미터"처럼 게임 숫자를 숫자로 적습니다(숫자 뒤에 게임 단위가 올 때만, 번역도 같은 숫자). 1초도 안 되는 짧은 소리는 앞뒤에 아주 짧은 무음을 붙여 받아 적어, 짧은 잡음에서 엉뚱한 자막이 생기는 일이 줄었습니다. 왼쪽 상태 칸 아래에 지금 품질과 언어가 한 줄로 보이고, 시계 옆 아이콘 메뉴에서 통역 시작/멈춤과 자막 보이기/숨기기를 고를 수 있으며, 처음 통역을 시작할 때 단축키를 한 번 알려 줍니다. 같은 날 0.2.7: 앱 화면을 새 홈페이지와 같은 느낌으로 바꿨습니다(창 위 단청 4색 띠, 첫 화면의 단청 무늬, 두 색 큰 제목). 새로 설치하면 지금처럼 한국 전통 모양으로 시작하고, 무늬는 가벼운 선과 도형으로 그려 게임 옆에서도 가볍습니다. 통역 기능과 개인정보 처리는 그대로입니다. 2026-11-24 0.2.6: 권장 단계에서 누가 말할 때마다 게임이 잠깐씩 끊기던 문제를 고쳤습니다(게임 화면이 앞에 있으면 가벼운 인식 모델 사용, 최고는 그대로). 선택 기능 클라우드 음성 인식(실험, 기본 꺼짐)을 넣었습니다. 켜고 따로 동의하면 말이 끝난 부분의 소리만 Cloudflare 서버로 보내 글자로 받아 PC 부담을 줄이고, 늦거나 끊기거나 무료 한도가 끝나면 PC가 바로 처리합니다(소리·글자 저장 안 함, 개인정보 처리방침 5장). 자동 언어 감지가 짧거나 작은 목소리에서 흔들리면 그 소리에서 쓰던 언어로 받아 적고, 반말 자막에 섞이던 존댓말을 정리했습니다. 2026-11-22 0.2.4: 첫 실행 안내 화면의 "자막은 AI가 만들어 틀릴 수 있다" 안내를 되살리고 여러 언어에서 영어로 나오던 문구를 고쳤으며, 통역 준비 화면을 쉬운 말로 바꿨습니다(29개 언어 번역은 AI 번역, 사람 검수 전). 같은 날 0.2.3: 그래픽카드 메모리가 8GB 이상이면 권장에서도 가장 정확한 인식 모델(large-v3-turbo)을 써서, 목소리와 마이크가 제각각인 시험 음성 516개의 오류율이 70.8%에서 47.5%로 줄었습니다. 권장·최고에서는 영어→한국어도 Hy-MT2로 옮기고, 게임 중 음성 채팅은 팀원끼리 쓰는 반말로, 게임이 아닐 때는 기본 번역으로 옮깁니다(설정 → 번역 → 한국어 자막 말투에서 고정 가능). 최고에서는 게임 화면이 앞에 있으면 중간 자막을 꺼 렉을 줄입니다. 기본 모양이 한국 전통(한지 낮, 먹 밤)으로 바뀌었고 설정 → 창 색에서 언제든 유리 모양으로 바꿀 수 있습니다(직접 밝게/어둡게를 고른 분은 그대로). 설정과 용어집은 Ctrl+F와 한글 초성으로 찾을 수 있고, 게임 용어집이 8개가 됐고, 말하는 사람 수를 자동 또는 1~6명으로 정할 수 있습니다. 스크롤 막대와 메뉴 표시도 깔끔하게 다듬었습니다. 이전 0.2.1: 마이크가 멀거나 소리가 작은 사람의 말을 "너무 조용하다"며 버리던 문제를 고쳐 작은 목소리도 자막으로 나오고(시험에서 빈 자막 43줄 중 34줄 → 2줄), 게임 화면이 앞에 있으면 미리보기 자막을 1.4초에 한 번만 만들어 그래픽카드를 덜 씁니다(최종 자막은 그대로). 같은 날 0.2.0 업데이트: 한지 낮·먹 밤의 한국 전통 테마(설정 → 테마), 전체 화면으로 배그·발로란트·CS2를 하면 그 게임 용어집과 게임 말투 번역을 자동으로 쓰고 자막이 게임이 있는 모니터로 따라가는 기능(창 제목과 위치만 확인), 음성방 Steam 초대 버튼, 진단 정보 복사 버튼이 들어갔습니다. 처음 0.2.0에서는 게임 중 그래픽카드 메모리가 모자라면 자동으로 가벼운 모드로 바뀌어 미리보기 자막을 끄고 번역 모델 메모리를 비웁니다(설정에서 끌 수 있음). 게임 소리 속 목소리마다 색과 기호, 직접 붙인 이름이 붙고(온말을 끄면 지워짐), 팀원 이름을 더 잘 알아듣고 번역할 때 이름을 그대로 둡니다. 번역은 직역 대신 그 나라 게이머가 실제로 쓰는 말투에 가깝게 나옵니다. 욕설 가리기(기본 켬)와 유리 느낌의 새 자막 디자인도 들어갔습니다. 0.1.1에서는 유리처럼 맑은 새 화면, 새 번역 모델 Hy-MT2(한국어→영어와 여러 언어), 자주 쓰는 순서로 정리한 설정, 좁은 창에서도 깨지지 않는 음성방과 말하는 사람 표시가 들어갔습니다. 읽어주기, 마이크로 번역 보내기, 개인 클라우드 번역 키, 옛 시작 영상, 단축키 4개는 뺐습니다(남은 단축키: 시작/정지 Alt+Shift+P, 자막 켜기/끄기 Alt+O, 자막 고정 Alt+L). 쓰지 않는 큰 모델을 정리했고, 개인정보 처리방침에 법이 정한 항목을 더했습니다. Steam이 자동으로 업데이트합니다.',
        },
        {
          label: 'Windows 실기 확인 (2026-11-20)',
          value: '빌드·화면·소리 장치 확인 · 일부 문제 남음',
          detail: '실제 Windows 11 PC에서 앱 빌드, 동의 테스트 56개, 단위 테스트 대부분, 소리 장치 테스트 26개가 통과했습니다. 첫 확인에서 찾은 작은 창의 자막 영역 문제 등은 고친 뒤 두 번째 확인을 했습니다. 실제 음성 인식·번역 품질과 게임 동시 실행 성능은 아직 시험하지 않았습니다.',
        },
        {
          label: '공개 상태',
          value: 'Playtest 공개 · 본편 미출시',
          detail: 'Playtest는 Steam 상점 페이지의 Playtest 참여 버튼으로 받을 수 있습니다. 본편 출시일은 정하지 않았습니다. 이후 변경은 Steam과 공식 안내에서 확인하세요.',
        },
        {
          label: '앞으로 계획',
          value: '실제 음성 품질 확인 · 배그·발로란트 먼저',
          detail: '한국어 받아쓰기를 먼저, 그다음 모든 언어의 번역 품질을 실제 게임에서 확인하며 다듬을 계획입니다. 일정은 정하지 않았습니다.',
        },
        {
          label: '개발 속도 안내',
          value: '1인 개발 · 여가 시간에 만드는 무료 앱',
          detail: '온말은 개발자 한 명이 여가 시간에 만들고 운영하는 무료 개인 프로젝트입니다. 그래서 개발과 업데이트, 문의 답변에 시간이 오래 걸릴 수 있습니다. 어떤 회사나 기관과도 관계없습니다. 너그럽게 기다려 주셔서 감사합니다.',
        },
      ],
      ctaSteamFollow: 'Steam에서 Playtest 참여',
      ctaDiscordJoin: 'Discord 도움말·문의',
      statusLabel: '지금 상태',
      specsLabel: '세부 현황',
    },
    nameBand: {
      title: '이름의 뜻',
      onGloss: '모든, 온전한. 온나라의 ‘온’',
      malGloss: '사람이 하는 말',
      sentence: '온 나라의 말이\n한데 모인다.',
      romanNote: '영어 등 다른 언어에서는 로마자로 Onmal이라고 씁니다.',
    },
    faq: {
      kicker: 'FAQ · 사용 전 확인',
      title: '자주 묻는 질문',
      items: [
        { question: '지금 설치하거나 Playtest에 참여할 수 있나요?', answer: '네. Steam 상점 페이지에서 Playtest 참여를 누르면 Steam 라이브러리에 추가되고 설치할 수 있습니다(Windows 11 64비트, 약 4.6GB). 현재 기본 빌드는 0.6.0입니다. 테스트 빌드라 오류가 있을 수 있고, 본편 정식 출시일은 아직 정하지 않았습니다.' },
        { question: '‘온말’은 무슨 뜻인가요?', answer: '‘온’은 온나라처럼 ‘모든, 온전한’을, ‘말’은 사람의 말을 뜻합니다. 온말은 온 나라의 말들이 한데 모인다는 뜻을 담은 이름입니다. 영어 등 다른 언어에서는 로마자로 Onmal이라고 씁니다.' },
        { question: '업데이트가 왜 느린가요?', answer: '온말은 개발자 한 명이 여가 시간에 만드는 무료 개인 프로젝트라 개발과 업데이트에 시간이 오래 걸립니다. 서두르기보다 실제 Windows에서 확인한 뒤 조금씩 내놓겠습니다. 문의 답변도 늦어질 수 있으니 양해 부탁드립니다.' },
        { question: 'Mac에서도 다운로드할 수 있나요?', answer: '아니요. 온말은 Windows 11 64비트 전용이며 Mac 판은 제공하지 않습니다.' },
        { question: '무료인가요? 인터넷이나 개인 API가 꼭 필요한가요?', answer: '온말은 무료·비수익으로 준비 중이며 결제·구독·광고가 없습니다. 음성 인식과 번역 모델은 동봉되며 내 PC에서 처리합니다. Steam 설치·업데이트에는 인터넷이 필요합니다. 개인 API 번역 기능은 없습니다.' },
        { question: '매번 시작 버튼을 눌러야 하나요?', answer: '0.1.0부터는 설정에서 켜 두기 모드를 켜면, 앱을 열었을 때 저장해 둔 게임이나 Discord에서 소리가 나면 자동으로 번역을 시작합니다. 기본값은 꺼짐이며, 첫 실행 동의를 마친 뒤에만 동작합니다.' },
        { question: '자막은 사람이 만드나요?', answer: '아니요. 자막은 내 PC에 설치된 AI 음성 인식·기계 번역 모델이 자동으로 만들며, 사람이 확인하거나 고친 내용이 아닙니다. 틀릴 수 있으니 중요한 내용은 직접 확인해 주세요. 앱의 첫 실행 안내와 자막 화면에도 이 사실을 표시합니다.' },
        { question: '팀원 음성만 골라 번역하나요?', answer: '앱별 캡처와 언어 선택을 사용할 수 있지만 한 프로세스에 섞인 팀원 음성·게임 효과음·배경음을 자동으로 분리하지는 않습니다. 실제 입력 소스와 듣는 언어를 확인해야 합니다.' },
        { question: '자막이 없거나 번역이 이상하면 어떻게 하나요?', answer: '소리가 재생되는 출력 장치, 선택한 캡처 소스, 듣는 언어와 모델 준비 상태를 순서대로 확인하세요. 오류가 이어지면 버전·증상·설정 등 필요한 정보만 Discord나 이메일로 보내주세요. 개인 음성·대화 내용은 공개하지 마세요.' },
        { question: '게임 성능이나 안티치트 호환은 검증됐나요?', answer: '실제 Windows 게임 환경의 음성·통역과 성능 검증은 미완료입니다. 자동 검사와 교차 빌드 통과가 실기 품질을 보장하지 않습니다. 게임별 정책과 호환성을 확인해야 하며 특정 속도·정확도·FPS·안티치트 안전을 보장하지 않습니다.' },
      ],
    },
    video: {
      kicker: 'PRODUCT VIDEO · 영상 안내',
      title: '홍보 영상 · 말이 통하면, 이긴다',
      desc: '외국 팀원 말을 못 알아듣던 게이머가 온말을 켜고 한국어 자막으로 함께 이기는 39초 이야기입니다. 장면은 AI(Kling)로 만든 연출이고, 가운데 나오는 자막 화면만 실제 온말 0.2.3 화면입니다(자막 문장은 예시). 온말은 개발 중인 무료 Steam Playtest입니다.',
      playAria: '온말 홍보 영상 보기',
      modalTitle: '온말 홍보 영상 · 말이 통하면, 이긴다',
      closeModal: '영상 닫기',
      audioNotice: '목소리와 음악이 나옵니다. 플레이어의 재생 버튼을 누르면 시작하며 자동 재생하지 않습니다.',
      directLink: '재생되지 않으면 동영상 직접 열기',
      transcriptLabel: '영상 내용 설명(대본)',
      transcript:
        '밤, 헤드셋을 쓴 게이머가 팀원의 영어 콜 "Behind you!", "Two of them on B. Rotate now!"를 못 알아듣고 "어? 뭐라고?" 하다 집니다. 내레이터: "외국 팀원 말, 못 알아들어서 진 적 있죠? 이제 온말을 켜면, 팀원 말이 한국어 자막으로 떠요." 클릭 한 번에 방에 색이 돌아오고, 팀원 말이 사람마다 다른 색의 자막 "뒤에 있어!", "지금 B로 밀어!", "나이스 샷!"으로 뜹니다. 게이머는 "아, 고마워!", "오케이, 간다!"라고 답합니다. 실제 온말 자막 화면이 나오며 내레이터: "말하는 사람마다 색이 달라서, 누가 말했는지 바로 보여요." 게이머가 "이겼다!"며 환호하고, 내레이터: "말이 통하면, 이긴다. 온말. 지금 Steam에서 무료 플레이테스트로 만나 보세요." 끝 화면에 "개발 중인 테스트 버전 · 장면은 AI로 만든 연출, 자막은 예시입니다"가 표시됩니다.',
    },
    footer: {
      team: '토닥 Todak',
      statusSummary: 'Windows 11 64비트 · Steam Playtest 0.6.0 공개 · 무료·비수익',
      description:
        '팀원의 음성과 스토리 대사를 번역 자막으로 읽도록 돕는 Windows 전용 게임 대화 번역 앱 온말(Onmal)의 공식 웹사이트입니다.',
      linksHeading: '공식 링크 및 문의',
      steamLink: 'Steam 상점 페이지',
      discordLink: 'Discord 커뮤니티',
      xLink: '공식 X (@Onmal05)',
      developerProfileLink: '개발자 강동엽 · 네이버 프로필',
      emailLink: '이메일 문의 (todaklife@gmail.com)',
      changeLang: '언어 변경',
      operator:
        '운영: 개인 개발자 강동엽(토닥 Todak) · 문의 todaklife@gmail.com · 무료 배포, 판매·결제·광고 없음',
      aiNotice: '온말의 자막은 이용자 PC의 AI 모델이 자동으로 만든 결과이며 틀릴 수 있습니다.',
      copyright: '© 2026 토닥 Todak. All rights reserved.',
      legalHeading: '정책과 라이선스',
      backToTop: '맨 위로',
    },
    langModal: {
      title: '사이트 언어 선택',
      searchPlaceholder: '한국어, Korean, English, 영어 검색...',
      searchAria: '지원 언어 검색',
      noResults: '일치하는 언어가 없습니다. (지원 언어: 한국어, English)',
      close: '닫기',
      supportedNote: '현재 웹사이트는 한국어(Korean)와 영어(English)를 지원합니다.',
    },
    common: {
      imageFallback: '이미지를 불러올 수 없습니다.',
      retry: '다시 시도',
    },
  },
  en: {
    siteTitle: '온말 Onmal — Official Website',
    nav: {
      brandHomeAria: 'Go to Onmal home',
      iconAlt: 'Official Onmal app icon',
      features: 'Product',
      howItWorks: 'How It Works',
      screenshots: 'Screenshots',
      development: 'Development',
      faq: 'FAQ',
      video: 'Video',
      steam: 'Steam',
      discord: 'Discord',
      selectLanguage: 'Select site language',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      skip: 'Skip to content',
      langGroup: 'Site language',
      primary: 'Main menu',
    },
    hero: {
      statusBadge: 'Windows 11 64-bit Only · In Development & Testing',
      headline: 'Game conversations,\nsubtitled in your language.',
      supporting:
        'A Windows app whose on-PC AI turns teammates’ voice chat and story dialogue into translated subtitles you can read.',
      ctaSteam: 'Join the Playtest on Steam',
      ctaDiscord: 'Discord Community',
      unreleasedNotice:
        'Steam Playtest open · Current default build 0.6.0 · Full release TBD (checked 2026-12-05)',
      heroImageCaption:
        'Official Onmal app screen (Windows 0.2.3 app screen) — interpret screen for choosing the sound and languages, then starting',
      inspectFullSize: 'View original aspect ratio',
      themeSwitchDark: 'Interpret screen',
      themeSwitchIvory: 'Settings screen',
      heardLabel: 'Heard',
      captionLabel: 'Your subtitle',
      statusListLabel: 'Current status',
    },
    features: {
      kicker: 'PRODUCT OVERVIEW · CAPABILITIES',
      title: 'Four Focused Tools for Reading Game Conversations',
      subtitle:
        'Built to turn spoken voice chat and story dialogue into readable subtitles without synthetic clutter or complex audio setups.',
      items: [
        {
          num: '01',
          title: 'Offline Korean↔English and Multilingual Translation',
          meta: 'Processed on your PC · No external server required',
          desc: 'Translation runs directly on your PC with no cloud connection. From 0.1.1, English→Korean uses Marian, and Korean→English and other languages use the new Hy-MT2 model.',
        },
        {
          num: '02',
          title: 'Team Voice & Story Modes',
          meta: 'Context-aware glossary · Helps keep tactical callouts',
          desc: 'The game glossary helps preserve tactical callouts such as "B Site" in Team Voice Chat mode. Story Dialogue mode turns it off by default. How well this holds up in real games is still being checked, and recognition and translation can make mistakes.',
        },
        {
          num: '03',
          title: 'Adjustable Subtitle Size, Position & Background',
          meta: 'Minimal screen intrusion · Custom legibility',
          desc: 'Adjust subtitle size, window placement, and background appearance so essential game HUD elements remain clear.',
        },
        {
          num: '04',
          title: 'Read-aloud & in-game HUD (Optional)',
          meta: '9 young voices · Only in your headset · Small status pill',
          desc: 'Hear translated captions from teammates read aloud in your language (off by default, swear words never read). Sound plays only in your headset and is never sent to anyone. A small HUD beside the game shows listening state, language direction and who just spoke.',
        },
      ],
      localProcessingLabel: 'Translation Processing Architecture',
      localProcessingExact:
        'Subtitles are generated automatically by AI speech-recognition and translation models installed on your PC, and they can be wrong. Audio and subtitles are not sent to external AI services, except when you turn on the optional cloud speech recognition (experimental, off by default): then finished phrases are sent to Cloudflare to be transcribed, and nothing is stored.',
      localProcessingSub:
        'The speech recognition and translation models are bundled. The 0.6.0 read-aloud voices are also generated on your PC. There is no personal API translation and nothing is sent through your mic. Steam installs and updates need internet.',
      scopeLabel: 'Honest Scope & Limitations',
      scopeText:
        'Onmal does not promise universal support across all games, 100% translation accuracy, zero latency, guaranteed FPS figures, or verified hardware performance benchmarks. It is an assistive tool currently under active verification.',
    },
    howItWorks: {
      kicker: 'HOW IT WORKS · WORKFLOW',
      title: 'Select Audio Source → Choose Language → Start',
      subtitle:
        'The basic workflow after you join the Steam Playtest and install Onmal. Check audio output, languages, and model readiness first.',
      flowSummary: 'Select Audio Source → Choose Language → Start',
      steps: [
        {
          num: '01',
          title: 'Select Audio Source',
          uiLabel: 'Audio source · Pick a voice app (e.g. Discord)',
          desc: 'Choose an app, all computer sound, or an output device as appropriate. Game audio and team voices mixed in one process are not automatically separated.',
          screenshotId: 3,
        },
        {
          num: '02',
          title: 'Choose Language',
          uiLabel: 'Spoken language → Subtitle language',
          desc: 'Select the spoken language and your target subtitle language, and pick between Team Voice Chat or Story Dialogue mode.',
          screenshotId: 1,
        },
        {
          num: '03',
          title: 'Start',
          uiLabel: 'Start button · Subtitles appear',
          desc: 'Press Start and check the subtitle and source status. If subtitles are missing, check audio output, the source, spoken language, and model status, then consult help or Discord.',
          screenshotId: 2,
        },
      ],
      viewCapture: 'View official app screen',
      staticNotice:
        'These are 0.2.3 screens captured on Windows with the app’s own screen-capture mode on 2026-11-22; the captions are sample lines. Real audio and translation quality are validated separately.',
    },
    gallery: {
      kicker: 'SCREENSHOT GALLERY · WINDOWS 0.2.3 APP SCREENS',
      title: 'Official Onmal App Screens',
      subtitle:
        '0.2.3 screens (default Korean traditional look) captured on Windows with the app’s own screen-capture mode on 2026-11-22, shown in their original aspect ratio. Captions are sample lines, and the screens do not establish real audio or performance results.',
      openLightbox: 'Inspect full size',
      closeLightbox: 'Close (Esc)',
      prev: 'Previous screenshot',
      next: 'Next screenshot',
      zoomHint: 'Use Left/Right arrow keys (←/→) to navigate or press Esc to close.',
      counterLabel: 'Screenshot',
    },
    development: {
      kicker: 'DEVELOPMENT STATUS · CURRENT PROGRESS',
      title: 'Transparent Development & Verification Status',
      versionStatus: 'Playtest 0.6.0 live',
      releaseDateStatus: 'Full release TBD · Early Access planned',
      playtestStatus: 'Steam Playtest open to join',
      leadParagraph:
        'Onmal is being prepared as a free, non-commercial app. As of 2026-11-20 you can join the Playtest from the Steam store page; since 2026-12-05 its default build is 0.6.0. Real in-game audio and translation quality are still being checked.',
      specs: [
        {
          label: 'Target platform',
          value: 'Windows 11 64-bit first',
          detail: 'Onmal is Windows only. The Mac app code was removed in 0.1.1, and no Mac version is offered.',
        },
        {
          label: 'PC requirements (measured on 0.1.1)',
          value: 'Minimum: 4-core CPU (AVX2), 8 GB RAM · Recommended: 6 cores, 16 GB RAM, GPU with 8 GB VRAM',
          detail: 'Based on the app quality tiers. Minimum runs on the CPU without a GPU, and translation can take about 2 seconds per sentence. Recommended and Best use a Vulkan GPU; measured on one PC (RTX 4060 8 GB) on 2026-11-21, the app used about 2.2–2.5 GB of graphics memory and 2.8–3.6 GB of system memory. With a game, add about 2.5 GB VRAM and 4 GB RAM to the game requirements. The install is about 3.2 GB.',
        },
        {
          label: 'Current Playtest build',
          value: 'Default 0.6.0 (Build 27165051)',
          detail: 'The build on the Steam Playtest default branch since 2026-11-29. Earlier defaults were 0.2.7 (Build 27005447), 0.2.6 (Build 26893260), 0.2.4 (Build 26847945), the 0.2.0 update (Build 26841016), 0.2.0 (Build 26832610), 0.1.1 (Build 26830031) and 0.1.0 (Build 26823802). The main app has not been released.',
        },
        {
          label: 'Automated checks reported (0.0.8)',
          value: '2,606 regression checks passed',
          detail: 'The automated results published on the Steam store for 0.0.8. They are separate from real Windows runtime, audio, and performance results.',
        },
        {
          label: 'Validation still needed',
          value: 'Real Windows audio, translation & gaming performance',
          detail: 'Physical hardware, a clean Steam installation, speech and translation quality, and game performance impact still need validation. Speed, accuracy, and anti-cheat compatibility are not guaranteed.',
        },
        {
          label: 'What changed in 0.6.0, 0.5.0 and 0.4.0',
          value: 'Available in the Playtest',
          detail: '0.6.0 on 2026-12-05: translated captions from teammates who speak another language can be read aloud in your language (9 young voices, off by default; turn on in Settings > Sound, Alt+Shift+V or the tray; sound plays only in your headset and swear words are never read). With enough graphics memory a human-like voice (Qwen3-TTS) is used, otherwise a light voice (Supertonic 3). A small in-game HUD on the middle left shows listening state, language direction, the colour of who just spoke, the read-aloud voice and light mode, and the caption band now has an ink background with a dancheong stripe and gold border. Korean captions grow every 0.3 seconds while people talk, and PUBG and VALORANT words and short callouts are translated more accurately. Cloud speech recognition is asked about separately at first launch (existing users once after this update) and only turns on if you agree. Steam friend voice rooms were removed. 0.5.0 earlier the same day: when started from Steam, your languages, subtitle look, hotkeys, per-game settings and My terms glossary are saved to Steam Cloud and follow you to other PCs (audio devices, quality level, consent records, voice and subtitles are never included; turn it off in Settings > Privacy; see the privacy notice). Onmal remembers each game\'s languages and subtitle position, and Alt+L shows the last 3 lines again after subtitles fade. Fix a misheard word from the tray and it comes out right next time, and Alt+Shift+T translates your own message and copies it to the clipboard (Onmal never types into the game). The translation engine is now Hy-MT3 (23 of 24 directions scored higher on Onmal\'s game-chat tests), short lines are translated with the same speaker\'s previous sentence as context, and lines that are entirely glossary terms show instantly. While you play, the translation engine also lets the game use the graphics card first, and on Highest a smaller speech model takes over briefly when subtitles fall behind. It also includes 0.4.1: live captions always on. 0.4.0 on 2026-12-03: new installs start on the new Auto quality, which acts like Minimum or Recommended depending on graphics memory; a level you pick yourself always wins and existing settings are kept. Live (partial) captions are now a simple on/off switch (final captions still show when off), and under heavy game load live captions you turned on stay on and refresh every 4 seconds. If you switch the situation mid-sentence, that sentence keeps its original context. The startup screen is now about 1 second, and long language names no longer break mid-word in narrow windows. 0.3.1 the same day: the app icon and startup logo are now an ink-brush logo, and the Homepage and Instagram buttons open the new ONBUL pages. A first-screen freeze on the test branch was fixed. Interpretation and data handling are unchanged. 0.3.0 on 2026-11-30: made-up captions from game sound effects and noise (phantom captions) are filtered out, and while a game is in front Onmal transcribes only that game (can be turned off in Settings > Performance). Recommended now shows captions while someone is still talking, and Korean gamer slang is spelled out before translation into other languages. The left menu is down to Interpret, Settings and Info, and you can drag subtitles to where you want them. Steam friend voice-room invites now actually arrive, and the friend list has search. 0.2.8 on 2026-11-29: Korean captions now write game numbers as digits, e.g. "삼배율" becomes "3배율" (3x scope), "두 시 방향" becomes "2시 방향" (2 o\'clock) and "이백 미터" becomes "200미터" (only when a game unit follows; translation gets the same digits). Very short sounds get a tiny bit of silence on both sides before recognition, so short noise produces fewer made-up captions. The left rail now shows your quality and languages in one line, the tray icon menu can start/stop interpreting and show/hide subtitles, and the first time you start, the hotkeys are shown once. 0.2.7 the same day: the app screens now match the new homepage (a four-colour dancheong stripe at the top of the window, dancheong shapes on the first screen and large two-tone headings). New installs still start in the Korean traditional look, and the shapes are light vector drawings, so there is no extra load next to games. Interpretation and data handling are unchanged. 0.2.6 on 2026-11-24: fixed short game stutters on Recommended whenever someone spoke (the light speech model is used while a game is in front; Best is unchanged). Added optional cloud speech recognition (experimental, off by default): if you turn it on and agree separately, only finished phrases are sent to Cloudflare servers and come back as text to take load off your PC, and if it is slow, offline or the free limit runs out your PC handles that phrase (nothing is stored; see the privacy notice). When automatic language detection wobbles on short or quiet speech Onmal keeps the language that source was using, and polite endings mixed into casual Korean captions were cleaned up. 0.2.4 on 2026-11-22: the first-run guide again says AI captions can be wrong, lines that showed in English in many languages are fixed, and the model readiness screen uses plain words (translations in 29 languages are AI translations, not yet reviewed by people). 0.2.3 the same day: with 8 GB or more of graphics memory, Recommended now uses the most accurate speech model (large-v3-turbo); on 516 test clips with varied voices and microphones the error rate dropped from 70.8% to 47.5%. On Recommended and Maximum, English→Korean also uses Hy-MT2, in-game voice chat is translated into casual Korean and other audio gets the standard translation (you can fix the style in Settings → Translation → Korean subtitle tone). On Maximum, preview captions turn off while a game is in front to reduce stutter. The default look is now Korean traditional (hanji day, ink night), and you can switch to the glass look anytime in Settings → Window colors (if you picked light or dark yourself, nothing changes). Settings and glossaries can be searched with Ctrl+F, there are now 8 game glossaries, and you can set the number of speakers to Auto or 1–6. Scroll bars and menu highlights were tidied up. Earlier, 0.2.1: speech from distant or quiet microphones is no longer thrown away as "too quiet" (empty captions in our test went from 34 of 43 lines to 2), and while a game is in front preview captions are made at most every 1.4 seconds to use less GPU (final captions unchanged). The 0.2.0 update the same day added a Korean traditional theme with hanji day and ink night looks (Settings → Theme), automatic game detection so PUBG, VALORANT or CS2 in full screen uses that game’s glossary and gamer-style translation and captions follow the game’s monitor (only the window title and position are checked), an Invite with Steam button in the voice room and Copy diagnostic info. The first 0.2.0 build added this: when graphics memory runs short during a game, Onmal switches to light mode on its own, turning off preview captions and freeing the translation model’s memory (can be turned off in Settings). Each voice in the game audio gets a colour, a symbol and a name you add (erased when Onmal closes), teammate names are recognised better and kept as they are in translations, translations sound closer to how gamers actually talk, and there is a swear filter (on by default) and a new glass caption design. 0.1.1 brought a clearer glass-like look, the new Hy-MT2 translation model (Korean→English and many languages), settings ordered by how often you use them, and a voice room that fits narrow windows and shows who is speaking. Read-aloud, sending translations through the mic, personal cloud translation keys, the old startup video and four hotkeys were removed (remaining: Start/Stop Alt+Shift+P, Show/Hide subtitles Alt+O, Pin subtitle Alt+L). Large unused models were dropped, and the privacy policy now lists the items Korean law requires. Steam updates it automatically.',
        },
        {
          label: 'Real Windows check (2026-11-20)',
          value: 'Build, screens & audio devices checked · Some issues remain',
          detail: 'On a real Windows 11 PC the app built, 56 consent tests, most unit tests and 26 audio-device tests passed. Issues found in the first pass, such as the subtitle area in small windows, were fixed and checked in a second pass. Real speech recognition and translation quality and in-game performance have not been tested yet.',
        },
        {
          label: 'Availability',
          value: 'Playtest open · Main app unreleased',
          detail: 'Get the Playtest with the Join the Playtest button on the Steam store page. No main release date is set. Check Steam and official announcements for later changes.',
        },
        {
          label: 'Plans',
          value: 'Real audio checks · PUBG & VALORANT first',
          detail: 'The plan is to keep improving Korean speech recognition first, then translation quality in every language, checked in real games. No dates are set.',
        },
        {
          label: 'Development pace',
          value: 'Solo developer · A free app made in spare time',
          detail: 'Onmal is a free personal project built and maintained by one developer in their spare time, so development, updates, and replies can take a long time. It is not affiliated with any company or organization. Thank you for your patience.',
        },
      ],
      ctaSteamFollow: 'Join the Playtest on Steam',
      ctaDiscordJoin: 'Discord help & questions',
      statusLabel: 'Status now',
      specsLabel: 'Details',
    },
    nameBand: {
      title: 'What the name means',
      onGloss: '“All, whole”, as in 온나라, every nation',
      malGloss: '“Words, speech”',
      sentence: 'The words of every nation,\ncoming together.',
      romanNote: 'Written Onmal in English and other languages.',
    },
    faq: {
      kicker: 'FAQ · BEFORE YOU START',
      title: 'Frequently Asked Questions',
      items: [
        { question: 'Can I install Onmal or join the Playtest now?', answer: 'Yes. Press Join the Playtest on the Steam store page to add it to your Steam library and install it (Windows 11 64-bit, about 4.6GB). The current default build is 0.6.0. It is a test build, so expect bugs; no full release date is set yet.' },
        { question: 'What does “Onmal” mean?', answer: 'In Korean, 온 (on) means “all” or “whole”, as in 온나라 (“every nation”), and 말 (mal) means “words” or “speech”. Onmal is the words of every nation coming together.' },
        { question: 'Why are updates slow?', answer: 'Onmal is a free personal project made by one developer in their spare time, so development and updates take a long time. Rather than rushing, each version is checked on real Windows PCs before release. Replies may also be slow; thank you for understanding.' },
        { question: 'Is there a Mac download?', answer: 'No. Onmal is Windows 11 64-bit only, and no Mac version is offered.' },
        { question: 'Is it free? Do I need internet or a personal API?', answer: 'Onmal is being prepared as a free, non-commercial app with no payments, subscriptions or ads. The speech recognition and translation models are bundled and run on your PC. Steam installation and updates need internet. There is no personal API translation.' },
        { question: 'Do I have to press Start every time?', answer: 'From 0.1.0, turn on keep-on mode in Settings and Onmal starts translating automatically when the saved game or Discord makes sound after the app opens. It is off by default and works only after first-run consent.' },
        { question: 'Are the subtitles made by people?', answer: 'No. Subtitles are generated automatically by AI speech-recognition and machine-translation models installed on your PC, and no person reviews or edits them. They can be wrong, so check anything important yourself. The app’s first-run guide and subtitle screen show this too.' },
        { question: 'Does it isolate only my teammates’ voices?', answer: 'App capture and language selection are available, but voices, effects, and background audio mixed within one process are not automatically separated. Check the actual input source and spoken language.' },
        { question: 'What if subtitles are missing or translation looks wrong?', answer: 'Check the playback device, selected capture source, spoken language, and model readiness in that order. If the issue continues, share only necessary details such as version, symptoms, and settings via Discord or email. Do not post private audio or conversation content.' },
        { question: 'Are gaming performance and anti-cheat compatibility verified?', answer: 'Real Windows gaming tests for audio, translation, and performance are incomplete. Automated checks and cross-build success do not establish real-device quality. Game policies and compatibility need checking; no speed, accuracy, FPS, or anti-cheat safety guarantee is offered.' },
      ],
    },
    video: {
      kicker: 'PRODUCT VIDEO',
      title: 'Promo Video · Talk Together, Win Together',
      desc: 'A 39-second story: a gamer who cannot follow foreign teammates turns on Onmal and wins with Korean subtitles. The scenes are AI-generated (Kling); only the subtitle screen in the middle is the real Onmal 0.2.3 interface (sample lines). Onmal is a free Steam Playtest in development. The narration is in Korean.',
      playAria: 'Watch the Onmal promo video',
      modalTitle: 'Onmal Promo Video · Talk Together, Win Together',
      closeModal: 'Close video',
      audioNotice: 'Includes voices and music. Use the player’s Play button to start; playback does not begin automatically.',
      directLink: 'Open the video directly if playback fails',
      transcriptLabel: 'Video description (transcript)',
      transcript:
        'At night, a gamer in a headset cannot follow teammates calling "Behind you!" and "Two of them on B. Rotate now!", asks "Huh? What?" and loses. Narrator (Korean): "Ever lost because you could not understand foreign teammates? Turn on Onmal and their words appear as Korean subtitles." One click brings colour back to the room, and each teammate\'s line appears as a subtitle in their own colour: "Behind you!", "Push B now!", "Nice shot!". The gamer answers "Thanks!" and "Okay, let\'s go!". The real Onmal subtitle screen appears: "Each speaker has their own colour, so you can see who said what." The gamer cheers "We won!" and the narrator closes: "Talk together, win together. Onmal, now a free Playtest on Steam." The end card reads "Test build in development · scenes are AI-generated, subtitles are examples".',
    },
    footer: {
      team: '토닥 Todak',
      statusSummary:
        'Windows 11 64-bit · Steam Playtest 0.6.0 live · Free and non-commercial',
      description:
        'Official website for Onmal (온말), a Windows-only gaming conversation translation app by Todak (토닥).',
      linksHeading: 'Official Channels & Contact',
      steamLink: 'Steam Store Page',
      discordLink: 'Discord Community',
      xLink: 'Official X (@Onmal05)',
      developerProfileLink: 'Developer 강동엽 · Naver Profile',
      emailLink: 'Email Contact (todaklife@gmail.com)',
      changeLang: 'Language',
      operator:
        'Operated by individual developer 강동엽 (Todak) · Contact todaklife@gmail.com · Free, with no sales, payments or ads',
      aiNotice: 'Onmal’s subtitles are generated automatically by AI models on the user’s PC and can be wrong.',
      copyright: '© 2026 토닥 Todak. All rights reserved.',
      legalHeading: 'Policies & licenses',
      backToTop: 'Back to top',
    },
    langModal: {
      title: 'Select Site Language',
      searchPlaceholder: 'Search 한국어, Korean, English, 영어...',
      searchAria: 'Search supported site languages',
      noResults: 'No matching site language found. (Supported: 한국어, English)',
      close: 'Close',
      supportedNote: 'This website is fully available in Korean (한국어) and English.',
    },
    common: {
      imageFallback: 'Unable to load image.',
      retry: 'Retry',
    },
  },
};
