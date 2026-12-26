# 実装タスクリスト（my_site）

進捗状況はチェックボックスで管理します。各フェーズの完了条件を満たしながら進めてください。

---

## Phase 0: 事前確認・環境セットアップ

- [x] サイト基本情報を確定し `docs/design.md` の未決定事項を埋める（サイト名、著者名、URL 形態、SNS リンク、フォーム方式）
- [x] Git リポジトリを初期化する（`git init`, `.gitignore` 整備）
- [x] Astro + TypeScript（strict）プロジェクトを初期化する
- [x] Tailwind CSS（および必要に応じて `@tailwindcss/typography`、`@astrojs/sitemap`）を導入する
- [x] `astro.config.mjs` に GitHub Pages 向けの `site` / `base` 設定を記述する
- [x] `npm run dev` および `npm run build` が正常動作することを確認する

**完了条件**: ローカルで Astro の初期画面が表示され、エラーなく静的ビルドできること。

---

## Phase 1: 基盤・共通レイアウト構築

- [x] `src/styles/global.css` で基本スタイル・カラー・タイポグラフィ方針を定義する
- [x] `src/data/site.ts`（サイト名、説明、ナビゲーション項目）と `src/data/profile.ts`（プロフィール・SNS リンク）を作成する
- [x] 内部リンク用のベースパス解決ヘルパーを用意する（プロジェクトページ運用時のリンク切れ防止）
- [x] `src/layouts/BaseLayout.astro` を作成する（SEO / OGP メタタグ、canonical、favicon 含む）
- [x] `src/components/Header.astro`（レスポンシブナビゲーション）と `src/components/Footer.astro` を作成する
- [x] `src/components/SocialLinks.astro` を作成する
- [x] `src/pages/404.astro` を作成する

**完了条件**: 共通ヘッダー・フッター・SEO メタを備えたベースレイアウトが動作すること。

---

## Phase 2: コンテンツ管理基盤（Content Collections）

- [x] `src/content.config.ts` に `works` および `blog` コレクションのスキーマを定義する
- [x] 下書き（`draft: true`）を本番ビルドで除外する取得ユーティリティを用意する
- [x] `src/content/works/` にサンプル（または実データ）の制作実績 Markdown を 1〜2 件作成する（3 件作成）
- [x] `src/content/blog/` にサンプル（または最初の記事）のブログ Markdown を 1〜2 件作成する（3 件作成）
- [x] `src/layouts/ArticleLayout.astro`（記事・制作実績詳細用の共通レイアウト）を作成する

**完了条件**: `npx astro check` で Content Collections の型検証がエラーなく通ること。

---

## Phase 3: 各ページ実装

### トップページ（`/`）
- [x] ヒーローセクション（タイトル・キャッチコピー・簡単な自己紹介・主要ページへの CTA）を実装する
- [x] ピックアップ制作実績セクション（`featured: true` または最新 3 件の Works カード表示）を実装する
- [x] 最新ブログ記事セクション（最新 3 件の Blog カード表示）を実装する
- [x] Contact / SNS への導線セクションを実装する

### プロフィール / About（`/about`）
- [x] 自己紹介・プロフィール画像エリアを実装する
- [x] スキルセット・使用技術一覧セクションを実装する
- [x] 経歴・活動履歴セクションを実装する

### 制作実績 / Works（`/works`, `/works/[slug]`）
- [x] `src/components/WorkCard.astro` を作成する
- [x] `/works` 制作実績一覧ページを実装する（公開日降順表示、タグ表示・絞り込み）
- [x] `/works/[slug]` 制作実績詳細ページを実装する（本文、技術タグ、デモ／GitHub リンク、一覧へ戻るリンク）

### ブログ / Blog（`/blog`, `/blog/[slug]`）
- [x] `src/components/BlogCard.astro` を作成する
- [x] `/blog` ブログ記事一覧ページを実装する（公開日降順表示、タグ・要約表示・絞り込み）
- [x] `/blog/[slug]` ブログ記事詳細ページを実装する（公開日・更新日、タグ、Markdown 本文、前後記事ナビ、一覧へ戻るリンク）

### お問い合わせ / Contact（`/contact`）
- [x] SNS リンク一覧を表示する
- [x] `src/components/ContactForm.astro` を実装する（外部フォームサービス連携対応・未設定時ガイド表示）
- [x] バリデーション・送信時のフィードバックを整える

**完了条件**: 全ページ間でリンク切れなく遷移でき、モバイル・デスクトップ双方で表示が整っていること。

---

## Phase 4: 品質確認・仕上げ

- [x] `public/favicon.svg`・`public/og-default.png`・`public/robots.txt` を配置する
- [x] サイトマップ（`sitemap-index.xml`）の出力を確認する
- [x] モバイル・タブレット・デスクトップ各幅のレスポンシブ実装を行う
- [x] アクセシビリティ対応（スキップリンク、見出し階層、`alt` 属性、フォーカス可視化、ARIA 属性）を実装する
- [x] `npx astro check` と `npm run build` が警告・エラーなく完了することを確認する
- [ ] `npm run preview` で本番相当のビルド結果をブラウザで最終確認する

**完了条件**: 本番ビルド成果物で全ページ・アセット・リンクが正常に動作すること。

---

## Phase 5: デプロイ・公開（GitHub Pages）

- [x] GitHub リポジトリを作成しローカルリポジトリを連携する
- [x] `.github/workflows/deploy.yml` を作成する（`astro check` → `npm run build` → GitHub Pages デプロイ）
- [ ] 実装コミットを `main` ブランチへ push する
- [ ] GitHub リポジトリ設定（Settings > Pages > Source: GitHub Actions）を有効化する
- [ ] 初回デプロイを実行し、公開 URL（`https://mskk0803.github.io/my_site/`）で全ページ・画像・スタイル・フォームが正常動作することを確認する
- [ ] （任意）カスタムドメイン・HTTPS 設定を行う

**完了条件**: `main` ブランチへの push で自動デプロイされ、公開サイトが問題なく閲覧できること。
