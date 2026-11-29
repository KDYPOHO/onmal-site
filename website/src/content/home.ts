// 2026-11-29 새 홈페이지(미니멀 + 단청 기하 + 유리) 첫 화면·요약 글.
// 긴 설명(개발 현황, FAQ, 영상 대본, 바닥글)은 utils/i18n.ts 에 그대로 있습니다.
// 글자를 바꾸면 tools/make-home-fonts.py 를 다시 돌리세요(npm test 가 빠진 글자를 잡습니다).
import type { SupportedLanguage } from '../utils/i18n';

export interface DemoLine {
  speaker: 1 | 2;
  name: string;
  heard: string;
  caption: string;
}

export const home = {
  ko: {
    nav: {
      points: '특징',
      steps: '사용법',
      screens: '화면',
      video: '영상',
      faq: '질문',
      cta: 'Playtest 참여',
    },
    hero: {
      badge: 'Steam Playtest · 무료 · 개발 중인 테스트 버전',
      lead: '게임 대화를,',
      before: '내 언어 ',
      mark: '자막',
      after: '으로.',
      sub: '게임 속 외국어 음성을 내 PC에서 알아듣고 한국어 자막으로 보여 주는 무료 Windows 앱입니다.',
      ctaSteam: 'Steam에서 Playtest 참여',
      ctaVideo: '소개 영상 보기',
      meta: ['Windows 11 64비트', '기본은 내 PC에서 처리', '음성·자막 저장 안 함'],
      demoLabel: '게임 위 자막 예시',
      demoNote: '화면 속 자막은 예시입니다.',
      heardTag: '들린 말',
      captionTag: '자막',
      demo: [
        { speaker: 1, name: '팀원 1', heard: 'Two of them on B. Rotate now!', caption: '둘이 B로 왔어, 지금 돌아와!' },
        { speaker: 2, name: '팀원 2', heard: 'Behind you! Watch your back.', caption: '뒤에 있어! 뒤 조심해.' },
        { speaker: 1, name: '팀원 1', heard: 'Nice shot. One left, he is low.', caption: '나이스 샷. 하나 남았어, 피 없어.' },
      ] as DemoLine[],
    },
    points: {
      title: '세 가지만 기억하세요',
      items: [
        {
          title: '내 PC에서 알아듣기',
          desc: '음성 인식과 번역 모델이 앱에 들어 있어, 기본으로는 소리를 밖으로 보내지 않습니다. 클라우드 음성 인식은 선택이고 기본 꺼짐입니다.',
        },
        {
          title: '게이머 말투 자막',
          desc: '팀 음성은 게임 용어집과 팀원끼리 쓰는 반말로 옮기고, 목소리마다 색과 모양을 붙여 누가 말했는지 보여 줍니다.',
        },
        {
          title: '게임 옆에서 가볍게',
          desc: '게임 화면이 앞에 있으면 가벼운 설정으로 바꿔 게임 부담을 줄입니다. 품질은 최소·권장·최고 중에서 고릅니다.',
        },
      ],
      note: '자막은 AI가 자동으로 만들어 틀릴 수 있습니다.',
    },
    steps: {
      title: '세 단계면 됩니다',
      items: [
        { title: '소리 고르기', desc: '게임이나 Discord처럼 들을 소리를 고릅니다.' },
        { title: '언어 고르기', desc: '상대가 말하는 언어와 자막 언어를 고릅니다.' },
        { title: '시작', desc: '시작을 누르면 게임 위에 자막이 뜹니다.' },
      ],
      nameLabel: '이름의 뜻',
    },
    screens: {
      title: '실제 앱 화면',
      note: '2026-11-22 Windows 0.2.3에서 앱이 직접 찍은 화면입니다. 자막은 예시 문장입니다.',
      tabs: ['통역 화면', '게임 위 자막', '음성방', '설정'],
      open: '크게 보기',
      close: '닫기',
    },
    trust: {
      title: '안심하고 쓰도록',
      items: [
        { title: '기본은 내 PC', desc: '음성과 자막은 기본으로 내 PC에서만 처리하고 저장하지 않습니다.' },
        { title: '클라우드는 선택', desc: '클라우드 음성 인식(실험)은 직접 켜고 따로 동의할 때만 쓰며, 기본 꺼짐입니다.' },
        { title: '무료 · 광고 없음', desc: '판매·결제·광고·후원이 없는 1인 개발 무료 프로젝트입니다.' },
      ],
      privacy: '개인정보 처리방침 보기',
    },
    impact: {
      line1: '말이 통하면,',
      line2: '이긴다.',
      sub: '외국 팀원의 콜아웃을 바로 읽을 수 있게, 온말이 게임 옆에서 조용히 자막을 띄웁니다.',
      stats: [
        { value: '0원', label: '광고·결제 없는 무료' },
        { value: '3단계', label: '최소 · 권장 · 최고 품질' },
        { value: '8개', label: '게임 용어집' },
        { value: '1~6명', label: '말하는 사람 구분' },
      ],
    },
    chips: ['내 PC에서 처리', '기록 저장 안 함', '목소리마다 색과 모양'],
    status: {
      title: '지금 상태',
      rows: [
        { label: 'Steam Playtest', value: '참여 가능' },
        { label: '기본 빌드', value: '0.2.7 (Build 27005447)' },
        { label: '정식 출시', value: '미정' },
      ],
      more: '자세한 개발 현황 보기',
    },
  },
  en: {
    nav: {
      points: 'Features',
      steps: 'How to use',
      screens: 'Screens',
      video: 'Video',
      faq: 'FAQ',
      cta: 'Join Playtest',
    },
    hero: {
      badge: 'Steam Playtest · Free · Test build in development',
      lead: 'Game voice chat,',
      before: 'as ',
      mark: 'subtitles',
      after: ' you can read.',
      sub: 'A free Windows app that listens to foreign-language voices in your games on your own PC and shows them as subtitles.',
      ctaSteam: 'Join the Playtest on Steam',
      ctaVideo: 'Watch the video',
      meta: ['Windows 11 64-bit', 'Runs on your PC by default', 'Voice and subtitles not stored'],
      demoLabel: 'In-game subtitle example',
      demoNote: 'Subtitles shown are examples.',
      heardTag: 'Heard',
      captionTag: 'Subtitle',
      demo: [
        { speaker: 1, name: 'Teammate 1', heard: '둘이 B로 왔어, 지금 돌아와!', caption: 'Two of them on B. Rotate now!' },
        { speaker: 2, name: 'Teammate 2', heard: '뒤에 있어! 뒤 조심해.', caption: 'Behind you! Watch your back.' },
        { speaker: 1, name: 'Teammate 1', heard: '나이스 샷. 하나 남았어, 피 없어.', caption: 'Nice shot. One left, he is low.' },
      ] as DemoLine[],
    },
    points: {
      title: 'Three things to know',
      items: [
        {
          title: 'Listens on your PC',
          desc: 'The speech and translation models ship with the app, so by default no audio leaves your PC. Cloud speech recognition is optional and off by default.',
        },
        {
          title: 'Subtitles that sound like gamers',
          desc: 'Team chat uses game glossaries and casual gamer phrasing, and every voice gets its own colour and shape so you can tell who spoke.',
        },
        {
          title: 'Light next to your game',
          desc: 'When a game is in front, Onmal switches to lighter settings to ease the load. Pick Minimum, Recommended or Maximum quality.',
        },
      ],
      note: 'Subtitles are made automatically by AI and can be wrong.',
    },
    steps: {
      title: 'Three steps',
      items: [
        { title: 'Pick the sound', desc: 'Choose what to listen to, such as a game or Discord.' },
        { title: 'Pick languages', desc: 'Choose the language spoken and your subtitle language.' },
        { title: 'Start', desc: 'Press Start and subtitles appear over your game.' },
      ],
      nameLabel: 'What the name means',
    },
    screens: {
      title: 'Real app screens',
      note: 'Captured by the app itself on Windows 0.2.3 on 2026-11-22. Subtitles are sample lines.',
      tabs: ['Interpret', 'In-game subtitles', 'Voice room', 'Settings'],
      open: 'View larger',
      close: 'Close',
    },
    trust: {
      title: 'Built to be trusted',
      items: [
        { title: 'Your PC by default', desc: 'Voice and subtitles are processed only on your PC by default and are never stored.' },
        { title: 'Cloud is optional', desc: 'Cloud speech recognition (experimental) is used only if you turn it on and agree separately. It is off by default.' },
        { title: 'Free · No ads', desc: 'A free one-person project with no sales, payments, ads or donations.' },
      ],
      privacy: 'Read the privacy policy',
    },
    impact: {
      line1: 'Understand the call,',
      line2: 'win the round.',
      sub: 'Onmal quietly puts subtitles next to your game so you can read foreign teammates’ callouts right away.',
      stats: [
        { value: '$0', label: 'Free, no ads or payments' },
        { value: '3', label: 'Quality levels' },
        { value: '8', label: 'Game glossaries' },
        { value: '1–6', label: 'Speakers told apart' },
      ],
    },
    chips: ['Runs on your PC', 'Nothing stored', 'A colour and shape per voice'],
    status: {
      title: 'Where things stand',
      rows: [
        { label: 'Steam Playtest', value: 'Open' },
        { label: 'Default build', value: '0.2.7 (Build 27005447)' },
        { label: 'Full release', value: 'Not scheduled' },
      ],
      more: 'Full development details',
    },
  },
} satisfies Record<SupportedLanguage, unknown>;
