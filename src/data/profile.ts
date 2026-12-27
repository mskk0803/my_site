export interface SocialLink {
  name: string;
  handle: string;
  url: string;
  icon: 'github' | 'x' | 'note' | 'instagram' | 'pixiv' | 'youtube' | 'mail';
}

export interface SkillGroup {
  category: string;
  items: readonly string[];
}

export interface TimelineItem {
  period: string;
  title: string;
  description: string;
}

export const PROFILE = {
  name: 'mskk0803',
  role: 'Developer & Creator',
  location: 'Japan',
  availability: 'Programming / Illustration / Creative Works',
  headline: 'コードと絵、日々の創作をまとめるポートフォリオ。',
  summary:
    'プログラミングで作った Web サイトやツール、描いたイラスト、その他さまざまな創作物をジャンルごとに展示しています。',
  bio: [
    'Web 開発を中心にプログラミングでのものづくりを行いつつ、イラスト制作やその他の創作活動にも取り組んでいます。',
    '作品そのものの色や表情が引き立つよう、サイト自体はシンプルなモノトーンのギャラリーとして設計しています。',
    'ご連絡や最新の活動については、下記の SNS アカウントよりお気軽にご覧ください。',
  ],
  interests: [
    'Web アプリケーション・静的サイトの設計と開発',
    'イラスト・風景や色彩の表現',
    '写真・映像・音・文章などジャンルを横断した個人創作',
    'シンプルで心地よい UI と表現の探求',
  ],
  skills: [
    {
      category: 'Programming',
      items: ['Astro', 'TypeScript', 'HTML / CSS', 'Tailwind CSS', 'React', 'Node.js'],
    },
    {
      category: 'Illustration & Creative',
      items: ['Digital Illustration', 'Color Study', 'Character / Landscape', 'Visual Direction'],
    },
    {
      category: 'Tools & Workflow',
      items: ['Git / GitHub', 'GitHub Actions', 'GitHub Pages', 'Markdown'],
    },
  ] satisfies readonly SkillGroup[],
  timeline: [
    {
      period: '2026 - Present',
      title: '個人ポートフォリオサイト（my_site）構築・作品展示',
      description:
        'プログラミング制作物・イラスト・その他創作をまとめて展示できる静的ギャラリーサイトを Astro + Tailwind CSS で制作・公開。',
    },
    {
      period: '2025',
      title: 'Web 開発とイラスト・創作活動の継続',
      description:
        'TypeScript を用いた個人ツール開発と並行して、デジタルイラストやビジュアル制作に取り組む。',
    },
    {
      period: '2024',
      title: '開発スタック・制作基盤の学習',
      description:
        'モダン Web 開発の基礎やコンポーネント設計、バージョン管理を習得し、個人制作を本格化。',
    },
  ] satisfies readonly TimelineItem[],
  /**
   * X / Instagram / pixiv / YouTube などを追加する場合はここに要素を追加してください。
   */
  socials: [
    {
      name: 'GitHub',
      handle: '@mskk0803',
      url: 'https://github.com/mskk0803',
      icon: 'github',
    },
    {
      name: 'X',
      handle: '@odorikosouex',
      url: 'https://x.com/odorikosouex',
      icon: 'x',
    },
    {
      name: 'note (@odorikosouex)',
      handle: 'note.com/odorikosouex',
      url: 'https://note.com/odorikosouex',
      icon: 'note',
    },
    {
      name: 'note (@odorikosousaku)',
      handle: 'note.com/odorikosousaku',
      url: 'https://note.com/odorikosousaku',
      icon: 'note',
    },
  ] satisfies readonly SocialLink[],
} as const;
