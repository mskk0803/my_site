/**
 * `import.meta.env.BASE_URL` と安全に結合し、GitHub Pages のサブパス配信でも
 * リンク切れしない内部パスを生成します。
 */
export function withBase(path: string): string {
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('mailto:') ||
    path.startsWith('#')
  ) {
    return path;
  }

  const rawBase = import.meta.env.BASE_URL || '/';
  const normalizedBase = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
  const normalizedPath = path.replace(/^\/+/, '');

  return `${normalizedBase}${normalizedPath}`;
}

/**
 * 現在のパスが対象ナビゲーション項目に一致するかを判定します。
 */
export function isActivePath(currentPathname: string, targetPath: string): boolean {
  const normalizedCurrent = currentPathname.replace(/\/+$/, '') || '/';
  const normalizedTarget = withBase(targetPath).replace(/\/+$/, '') || '/';

  if (targetPath === '/') {
    return normalizedCurrent === normalizedTarget;
  }

  return (
    normalizedCurrent === normalizedTarget ||
    normalizedCurrent.startsWith(`${normalizedTarget}/`)
  );
}

/**
 * Date を `YYYY.MM.DD` 形式でフォーマットします。
 */
export function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}.${month}.${day}`;
}
