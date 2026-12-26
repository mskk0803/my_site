export interface SocialLink {
  name: string;
  handle: string;
  url: string;
  icon: 'github' | 'x' | 'zenn' | 'mail';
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
  role: 'Web Developer / Software Engineer',
  location: 'Japan',
  availability: '個人開発・技術アウトプットを更新中',
  headline: 'シンプルで長く使える Web プロダクトをつくっています。',
  summary:
    'フロントエンドから静的サイト設計、日々の技術検証まで幅広く取り組んでいます。このサイトでは制作したプロジェクト（Works）と学んだこと（Blog）をまとめています。',
  bio: [
    'Web アプリケーションや静的サイトの設計・開発を行っています。使いやすさと保守性のバランスを意識しながら、軽量で読みやすいコードと UI を心がけています。',
    '個人開発では Astro や TypeScript、Tailwind CSS を中心に、日々の課題解決や学習ログの整理を目的としたツール・サイトを制作しています。',
    '新しい技術を試したときの気づきや設計の工夫は、再現できる形でブログに記録するようにしています。',
  ],
  interests: [
    'モダンフロントエンド設計（Astro / TypeScript / Tailwind CSS）',
    '静的サイト生成（SSG）とパフォーマンス最適化',
    'アクセシブルで迷わない UI / 情報設計',
    '開発体験（DX）改善と自動化ワークフロー',
  ],
  skills: [
    {
      category: 'Frontend',
      items: ['Astro', 'TypeScript', 'HTML / CSS', 'Tailwind CSS', 'React'],
    },
    {
      category: 'Backend & Infra',
      items: ['Node.js', 'Git / GitHub', 'GitHub Actions', 'GitHub Pages', 'REST API'],
    },
    {
      category: 'Workflow & Design',
      items: ['Responsive Design', 'Accessibility', 'SEO / OGP', 'Markdown / MDX'],
    },
  ] satisfies readonly SkillGroup[],
  timeline: [
    {
      period: '2026 - Present',
      title: '個人ポートフォリオ兼ブログサイト構築・運用',
      description:
        'Astro + TypeScript + Tailwind CSS を採用し、GitHub Pages で自動デプロイされる個人サイトを設計・公開。制作実績と技術記事を継続的に発信中。',
    },
    {
      period: '2025',
      title: 'Web アプリケーション・ツール開発',
      description:
        'TypeScript を中心としたフロントエンド開発や、開発ワークフローを効率化する小さな Web ツール・CLI の個人開発に取り組む。',
    },
    {
      period: '2024',
      title: 'Web 基礎・モダン開発スタックの習得',
      description:
        'HTML / CSS / JavaScript の基礎からスタートし、コンポーネント設計、型安全な開発、Git によるバージョン管理を体系的に学習。',
    },
  ] satisfies readonly TimelineItem[],
  socials: [
    {
      name: 'GitHub',
      handle: '@mskk0803',
      url: 'https://github.com/mskk0803',
      icon: 'github',
    },
  ] satisfies readonly SocialLink[],
  contact: {
    /**
     * Formspree や Web3Forms などのフォーム送信先 URL を設定すると、
     * /contact ページのフォームがそのまま本番送信に対応します。
     * 例: 'https://formspree.io/f/xxxxxxxx'
     */
    formEndpoint: '',
    responseNote: '通常 2〜3 営業日以内を目安にお返事いたします。',
  },
} as const;
