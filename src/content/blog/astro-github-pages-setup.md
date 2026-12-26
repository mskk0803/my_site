---
title: "Astro + Tailwind CSS で GitHub Pages 向け個人サイトを作った構成メモ"
description: "静的ポートフォリオ兼ブログサイトを Astro Content Collections と GitHub Actions で自動デプロイするまでの設計ポイントをまとめました。"
publishedAt: 2026-12-26
tags: ["Astro", "Tailwind CSS", "GitHub Pages"]
draft: false
---

個人ポートフォリオ兼ブログサイトを **Astro + TypeScript + Tailwind CSS** で構築し、GitHub Pages で公開する構成をまとめました。

## なぜ Astro を選んだのか

個人サイトや技術ブログは「コンテンツを速く・読みやすく届けること」が最優先です。Astro には以下の強みがあります。

- デフォルトで不要なクライアント JavaScript を配信しない（Zero JS by default）
- **Content Collections** により Markdown 記事のフロントマターを Zod スキーマで型チェックできる
- `output: 'static'` でそのまま GitHub Pages へ配信できる

## GitHub Pages サブパス配信での注意点

リポジトリ名が `<username>.github.io` ではないプロジェクトサイト（例：`https://mskk0803.github.io/my_site/`）では、`astro.config.mjs` で `site` と `base` を設定します。

```js
export default defineConfig({
  site: 'https://mskk0803.github.io',
  base: '/my_site',
  output: 'static',
});
```

さらに内部リンクを `/about` のように直接書くとルート（`/`）へ飛んでしまうため、`import.meta.env.BASE_URL` を使った小さなヘルパー関数を通すようにしておくと安全です。

## まとめ

Markdown を追加して `main` ブランチに push するだけでサイトが自動更新される環境が整いました。今後も制作実績や学びを少しずつ追記していきます。
