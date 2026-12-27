import { getCollection, type CollectionEntry } from 'astro:content';
import type { WorkCategory } from '../data/categories';

export type WorkEntry = CollectionEntry<'works'>;

function isPublished(draft: boolean): boolean {
  return import.meta.env.DEV ? true : !draft;
}

/**
 * 公開対象の制作実績を公開日降順で取得します。
 */
export async function getPublishedWorks(): Promise<WorkEntry[]> {
  const entries = await getCollection('works', ({ data }) => isPublished(data.draft));
  return entries.sort(
    (a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime(),
  );
}

/**
 * 指定ジャンルの公開作品を公開日降順で取得します。
 */
export async function getWorksByCategory(category: WorkCategory): Promise<WorkEntry[]> {
  const works = await getPublishedWorks();
  return works.filter((work) => work.data.category === category);
}

/**
 * トップページ向けのピックアップ作品を取得します。
 */
export async function getFeaturedWorks(limit = 6): Promise<WorkEntry[]> {
  const works = await getPublishedWorks();
  const featured = works.filter((work) => work.data.featured);
  if (featured.length >= limit) {
    return featured.slice(0, limit);
  }
  const rest = works.filter((work) => !work.data.featured);
  return [...featured, ...rest].slice(0, limit);
}
