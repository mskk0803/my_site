export const WORK_CATEGORIES = [
  {
    id: 'programming',
    label: 'プログラミング',
    enLabel: 'Programming',
    description: 'Web サイト・アプリケーション・ツールなどの開発実績',
  },
  {
    id: 'illustration',
    label: 'イラスト・絵',
    enLabel: 'Illustration',
    description: 'デジタルイラストや色彩・風景などの描いた作品',
  },
  {
    id: 'other',
    label: 'その他創作',
    enLabel: 'Other Works',
    description: '写真・映像・音楽などジャンル横断の創作物',
  },
] as const;

export type WorkCategory = (typeof WORK_CATEGORIES)[number]['id'];

export function getCategoryMeta(category: WorkCategory) {
  return WORK_CATEGORIES.find((item) => item.id === category) ?? WORK_CATEGORIES[0];
}
