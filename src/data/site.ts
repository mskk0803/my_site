export interface NavItem {
  label: string;
  href: string;
}

export const SITE = {
  title: 'mskk0803',
  fullTitle: 'mskk0803 — Portfolio',
  description:
    'プログラミング制作物・イラスト・その他創作をまとめた個人ポートフォリオサイトです。',
  author: 'mskk0803',
  lang: 'ja',
  ogImage: '/og-default.png',
  copyrightStartYear: 2026,
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Works', href: '/works' },
  { label: 'About', href: '/about' },
];
