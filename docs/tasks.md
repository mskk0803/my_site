# 実装タスクリスト（my_site）

進捗状況はチェックボックスで管理します。

---

## Phase 0: 環境セットアップ

- [x] Git リポジトリ初期化およびリモート連携（`mskk0803/my_site`）
- [x] Node.js 22 LTS + Astro 5 + TypeScript（strict）+ Tailwind CSS v4 + `@astrojs/sitemap` セットアップ
- [x] `astro.config.mjs` に GitHub Pages プロジェクトサイト向け `site` / `base` 設定を記述

---

## Phase 1: モノトーンギャラリー基盤・共通レイアウト

- [x] `src/styles/global.css` をモノトーン（白・黒・グレー）基調へ整備
- [x] `src/data/site.ts`（ナビゲーション: `Home / Works / About`）と `src/data/profile.ts`（プロフィール・SNS リンク）を整備
- [x] `src/utils/url.ts`（`BASE_URL` 解決・アクティブ判定・日付整形）を作成
- [x] `src/layouts/BaseLayout.astro`・`src/layouts/ArticleLayout.astro`（`mediaFirst` 対応）を整備
- [x] `src/components/Header.astro`・`Footer.astro`・`SocialLinks.astro`（GitHub / X / Instagram / pixiv / YouTube / Mail 対応）を整備
- [x] `src/pages/404.astro`・`public/favicon.svg`・`public/og-default.png`・`public/robots.txt` をモノトーン仕様で整備

---

## Phase 2: ブログ・お問い合わせフォーム削除 & Works ジャンル管理

- [x] ブログ関連ファイル（`src/pages/blog/`, `BlogCard.astro`, `src/content/blog/`, `blog` コレクション）を削除
- [x] 独立した `/contact` ページとお問い合わせフォーム（`ContactForm.astro`）を削除し、SNS リンクをトップ・About・フッターへ集約
- [x] `src/data/categories.ts` に 3 ジャンル（`programming` / `illustration` / `other`）を定義
- [x] `src/content.config.ts` の `works` スキーマに `category`・`medium` を追加
- [x] `src/utils/content.ts` を `works` 専用・ジャンル別取得対応に整理
- [x] 各ジャンルのサンプル作品（プログラミング 2 件、イラスト・絵 3 件、その他創作 1 件）と画像を作成

---

## Phase 3: 各ページ実装（ギャラリー仕様）

- [x] `src/components/WorkCard.astro` をジャンル別レイアウト（イラスト＝4:5 ギャラリー表示、開発/その他＝16:9 タグ付きカード）で実装
- [x] トップページ（`/`）にヒーロー、3 ジャンルショートカット、イラストギャラリー抜粋、開発・その他創作ピックアップ、SNS 導線を実装
- [x] Works 一覧（`/works`）にジャンル切替タブ（`?category=` クエリ連動）とジャンル別セクション表示を実装
- [x] Works 詳細（`/works/[slug]`）にイラスト優先レイアウトとクリック拡大ライトボックス（`<dialog>`）を実装
- [x] About ページ（`/about`）にプロフィール、SNS リンクカード、スキル・制作領域、活動履歴を実装

---

## Phase 4: 検証・公開（GitHub Pages）

- [x] `.github/workflows/deploy.yml` による GitHub Pages 自動デプロイ構築・初回公開確認（`https://mskk0803.github.io/my_site/`）
- [x] 今回の刷新内容で `npx astro check` と `npm run build` を検証する
- [x] 変更をコミットし `main` ブランチへ push して GitHub Pages の本番更新を確認する

---

## Phase 5: コンテンツ拡充（今後の運用）

- [ ] サンプル作品を自身のプログラミング制作物・イラスト・その他創作へ差し替え・追加する
- [ ] `src/data/profile.ts` に自身の紹介文・SNS リンクを追加する
