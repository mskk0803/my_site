---
title: "Content Collections で Works と Blog を型安全に管理する"
description: "Astro の Content Collections と Zod スキーマを使い、下書き管理や日付ソートを安全に扱うパターンを紹介します。"
publishedAt: 2026-12-10
tags: ["Astro", "TypeScript", "Markdown"]
draft: false
---

Markdown ベースでブログや制作実績を運用していると、「日付の書式ミス」や「必須フィールドの抜け」が起きがちです。Astro の **Content Collections** を使うと、ビルド時や `astro check` のタイミングでこれらを即座に検知できます。

## スキーマ定義のポイント

`src/content.config.ts` で次のように `draft` や `publishedAt` を定義しておくと便利です。

```ts
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});
```

## 下書き（draft）の扱い

ローカル開発中（`import.meta.env.DEV`）は下書きもプレビューできるようにしつつ、本番ビルドでは `draft: true` の記事を除外するヘルパー関数を 1 箇所にまとめておくと、一覧・詳細・トップページすべてで挙動が統一されます。

こうした小さな型安全の積み重ねが、長期運用しやすい個人サイトにつながります。
