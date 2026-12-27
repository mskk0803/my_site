# 設計書（my_site）

## 1. 概要・目的

プログラミングで作った制作物、描いたイラスト、その他創作物（写真・映像・音楽など）をジャンルごとに展示し、プロフィールと SNS リンクをまとめる個人ポートフォリオサイトを構築する。

### コンセプト
- **作品が主役のモノトーンギャラリー**: UI を白・黒・グレー基調に抑え、イラストや制作物の色彩・表情を引き立てる
- **ジャンル別の最適な見せ方**: イラストは画像重視のギャラリー表示、プログラミング・その他創作は技術タグや概要が分かりやすいカード表示
- **シンプル・高速・運用コストゼロ**: Astro による完全静的生成（SSG）と GitHub Pages + GitHub Actions による自動公開

---

## 2. 技術スタック・アーキテクチャ

| 領域 | 採用技術 | 採用理由 |
| --- | --- | --- |
| フレームワーク | Astro（`output: 'static'`） | 軽量な静的出力、画像最適化、Content Collections による型安全な作品管理 |
| 言語 | TypeScript（strict） | コンポーネント Props や作品スキーマの型安全性確保 |
| スタイリング | Tailwind CSS v4 + `@tailwindcss/typography` | モノトーン基調の一貫したレイアウトとレスポンシブ実装 |
| コンテンツ管理 | Astro Content Collections（Markdown） | Git 管理下で作品・画像・ジャンルを構造化して運用可能 |
| ホスティング | GitHub Pages | 無料・高信頼、リポジトリ連携が容易 |
| CI/CD | GitHub Actions | `main` ブランチへの push 時に自動チェック・ビルド・デプロイ |

---

## 3. サイトマップ・ページ設計

※ブログ機能および独立したお問い合わせページ／フォームは持たない構成とする。SNS リンクはトップ・About・フッターに集約する。

| パス | ページ名 | 主な役割・掲載内容 |
| --- | --- | --- |
| `/` | トップページ | ヒーロー（キャッチコピー・概要・SNS リンク）、3 ジャンルへのショートカット、イラストギャラリー抜粋、プログラミング＆その他創作ピックアップ、About / SNS 導線 |
| `/works` | 制作物・作品一覧（Works） | 上部タブ（`すべて` / `プログラミング` / `イラスト・絵` / `その他創作`）によるジャンル切替と、`?category=` クエリ連動。ジャンルごとに最適なカードレイアウトで表示 |
| `/works/[slug]` | 作品詳細 | 作品画像（クリックでライトボックス拡大表示対応）、ジャンル・制作媒体・タグ・公開日、作品コメント（Markdown）、デモ／GitHub リンク。イラストは画像を最上部に配置 |
| `/about` | プロフィール（About） | 自己紹介、SNS リンクカード一覧、スキル・制作領域、関心テーマ、活動履歴 |
| `/404` | 404 ページ | 存在しない URL アクセス時の案内・トップ／Works への戻りリンク |

---

## 4. ディレクトリ構成設計

```text
my_site/
├── .github/
│   └── workflows/
│       └── deploy.yml           # GitHub Pages ビルド & デプロイ
├── docs/
│   ├── design.md                # 本設計書
│   └── tasks.md                 # 実装タスクリスト
├── public/
│   ├── favicon.png              # サイトファビコン（64x64）
│   ├── apple-touch-icon.png     # Apple Touch Icon（180x180）
│   ├── og-default.png           # モノトーンデフォルト OGP 画像
│   └── robots.txt
├── src/
│   ├── assets/
│   │   ├── site-icon.png        # サイト共通アイコン画像
│   │   └── works/               # 作品画像（astro:assets 最適化対象）
│   ├── components/
│   │   ├── Header.astro         # グローバルナビゲーション（Home / Works / About）
│   │   ├── Footer.astro         # コピーライト・ナビ・SNS リンク
│   │   ├── WorkCard.astro       # ジャンル別作品カード（ギャラリー型 / 詳細カード型）
│   │   └── SocialLinks.astro    # SNS アイコン・リンク一覧（compact / cards）
│   ├── content/
│   │   └── works/               # 作品 Markdown（全ジャンル共通コレクション）
│   ├── content.config.ts        # Content Collections スキーマ定義（works）
│   ├── data/
│   │   ├── site.ts              # サイト名・説明・ナビ定義
│   │   ├── profile.ts           # プロフィール・スキル・経歴・SNS リンク定義
│   │   └── categories.ts        # Works ジャンル定義（programming / illustration / other）
│   ├── layouts/
│   │   ├── BaseLayout.astro     # HTML 骨格・SEO/OGP・Header/Footer
│   │   └── ArticleLayout.astro  # 作品詳細ページ用レイアウト（mediaFirst 切替対応）
│   ├── utils/
│   │   ├── url.ts               # BASE_URL 解決・アクティブ判定・日付整形
│   │   └── content.ts           # Works 取得・ジャンル絞込・下書き除外・並び替え
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── 404.astro
│   │   └── works/
│   │       ├── index.astro
│   │       └── [slug].astro
│   └── styles/
│       └── global.css           # Tailwind 読み込み・モノトーンベーススタイル
├── AGENTS.md
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

---

## 5. コンテンツスキーマ設計

Astro Content Collections（`src/content.config.ts`）で `works` コレクションを定義する。

### `works` コレクション

| フィールド | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `title` | `string` | 必須 | 作品タイトル |
| `description` | `string` | 必須 | 概要・meta description 用の短い説明 |
| `category` | `'programming' \| 'illustration' \| 'other'` | 必須 | 作品ジャンル（プログラミング / イラスト・絵 / その他創作） |
| `publishedAt` | `date` | 必須 | 公開日または制作時期 |
| `tags` | `string[]` | 任意（default: `[]`） | 使用技術・モチーフ・キーワードタグ |
| `medium` | `string` | 任意 | 制作媒体・ツール表記（例: `Web App`, `Digital Illustration`, `Audio / Visual`） |
| `thumbnail` | `image()` | 任意 | 作品画像・サムネイル（`src/assets/works/` からの相対パス） |
| `repoUrl` | `string (url)` | 任意 | GitHub リポジトリ URL |
| `demoUrl` | `string (url)` | 任意 | 公開サイト・デモ・外部作品 URL |
| `featured` | `boolean` | 任意（default: `false`） | ピックアップ表示フラグ |
| `draft` | `boolean` | 任意（default: `false`） | 下書きフラグ（本番ビルド除外） |

---

## 6. UI / デザイン・非機能要件

### デザインシステム（モノトーンギャラリー）
- 背景: `#fafafa`（`neutral-50`）、サーフェス: `#ffffff`
- テキスト: `#171717`（`neutral-900`） / サブテキスト: `#525252`（`neutral-600`）
- ボーダー: `#e5e5e5`（`neutral-200`）
- アクセント / アクティブ状態: `#171717`（漆黒）により UI の色を抑え、作品画像が最も映える構成にする。

### ジャンル別の表示仕様
- **イラスト・絵（`illustration`）**: 4:5 比率のギャラリーカードで画像を大きく見せ、タイトルと制作年/媒体を控えめに添える。詳細ページでは画像を最上部に配置し、クリックで `<dialog>` によるライトボックス拡大表示が可能。
- **プログラミング（`programming`） / その他創作（`other`）**: 16:9 サムネイル＋媒体ラベル＋タイトル＋概要＋タグ一覧のカード形式。詳細ページではデモ／GitHub リンクと解説本文を表示。

### アクセシビリティ・SEO・パフォーマンス
- 全ページで `<title>`, `meta description`, OGP, Twitter Card, canonical URL を出力し、`@astrojs/sitemap` と `public/robots.txt` を配置。
- 画像は Astro の `<Image />` で WebP 最適化・レスポンシブ `widths` を自動生成する。

---

## 7. デプロイ・CI/CD 設計（GitHub Pages）

- 公開 URL: `https://mskk0803.github.io/my_site/`
- `astro.config.mjs`: `site: 'https://mskk0803.github.io'`, `base: '/my_site'`, `output: 'static'`
- `.github/workflows/deploy.yml`: `main` push / 手動実行時に `npm ci` → `npx astro check` → `npm run build` → `actions/upload-pages-artifact` → `actions/deploy-pages`

---

## 8. 今後のカスタマイズ項目

- [ ] 実際の作品画像（`src/assets/works/`）と作品 Markdown（`src/content/works/`）への差し替え・追加
- [ ] `src/data/profile.ts` に X / Instagram / pixiv 等の SNS リンクや自身のプロフィール文を反映
