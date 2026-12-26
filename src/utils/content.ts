import { getCollection, type CollectionEntry } from 'astro:content';

export type WorkEntry = CollectionEntry<'works'>;
export type BlogEntry = CollectionEntry<'blog'>;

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
 * トップページ向けのピックアップ制作実績を取得します。
 * featured フラグ付きを優先し、不足分は新しい順で補完します。
 */
export async function getFeaturedWorks(limit = 3): Promise<WorkEntry[]> {
  const works = await getPublishedWorks();
  const featured = works.filter((work) => work.data.featured);
  if (featured.length >= limit) {
    return featured.slice(0, limit);
  }
  const rest = works.filter((work) => !work.data.featured);
  return [...featured, ...rest].slice(0, limit);
}

/**
 * 公開対象のブログ記事を公開日降順で取得します。
 */
export async function getPublishedPosts(): Promise<BlogEntry[]> {
  const entries = await getCollection('blog', ({ data }) => isPublished(data.draft));
  return entries.sort(
    (a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime(),
  );
}
