export interface NavItem {
  label: string;
  href: string;
}

export const SITE = {
  title: 'mskk0803',
  fullTitle: 'mskk0803 — Portfolio & Blog',
  description:
    'Web 開発の制作実績・技術メモ・プロフィールをまとめた個人ポートフォリオ兼ブログサイトです。',
  author: 'mskk0803',
  lang: 'ja',
  ogImage: '/og-default.png',
  copyrightStartYear: 2026,
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Works', href: '/works' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];
