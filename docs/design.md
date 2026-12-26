# 設計書（my_site）

## 1. 概要・目的

自身のプロフィール、制作実績（ポートフォリオ）、技術・日常の記事（ブログ）、および連絡手段をひとまとめにして発信する個人サイトを構築する。

### コンセプト
- **シンプル・高速**: 静的生成（SSG）による軽快な表示と高いメンテナンス性
- **拡張しやすいコンテンツ管理**: Markdown ベースで制作実績・ブログ記事を追加できる構成
- **運用コストゼロ**: GitHub Pages + GitHub Actions による自動ビルド・デプロイ

- **デザイン**:デザインはモダンな美術館のようなシンプルなデザインとすること

---

## 2. 技術スタック・アーキテクチャ

| 領域 | 採用技術 | 採用理由 |
| --- | --- | --- |
| フレームワーク | Astro | コンテンツ重視の静的サイトに最適、軽量な出力、Content Collections による型安全な Markdown 管理 |
| 言語 | TypeScript（strict） | コンポーネント Props やコンテンツスキーマの型安全性確保 |
| スタイリング | Tailwind CSS | 開発速度、レスポンシブ設計の容易さ、一貫したデザイン適用 |
| コンテンツ管理 | Astro Content Collections（Markdown / MDX） | Git 管理下で記事・制作実績を構造化して運用可能 |
| ホスティング | GitHub Pages | 無料・高信頼、リポジトリ連携が容易 |
| CI/CD | GitHub Actions | `main` ブランチへの push 時に自動チェック・ビルド・デプロイ |

### 出力モード
- Astro の静的出力（`output: 'static'`）を使用。
- サーバーレス関数や DB は持たず、純粋な静的ファイル（HTML / CSS / JS / 画像）を配信する。

---

## 3. サイトマップ・ページ設計

| パス | ページ名 | 主な役割・掲載内容 |
| --- | --- | --- |
| `/` | トップページ | ヒーロー（キャッチコピー・簡単な自己紹介）、注目 Works（最大 3 件）、最新 Blog 記事（最大 3 件）、About / Contact への導線 |
| `/about` | プロフィール（About） | 詳細な自己紹介、経歴・活動履歴、スキルセット・使用技術、興味分野 |
| `/works` | 制作実績一覧（Works） | 制作物カード一覧（サムネイル、タイトル、概要、使用技術タグ、公開年）、タグ／カテゴリによる整理 |
| `/works/[slug]` | 制作実績詳細 | 制作の背景・課題、担当範囲、技術スタック、スクリーンショット、GitHub / デモ URL |
| `/blog` | ブログ一覧（Blog） | 記事一覧（公開日、タイトル、抜粋、タグ）、新しい順に表示（下書き `draft: true` は本番非表示） |
| `/blog/[slug]` | ブログ記事詳細 | Markdown レンダリング本文、公開日・更新日、タグ、前後記事または一覧への戻り導線 |
| `/contact` | お問い合わせ・SNS（Contact） | SNS リンク集（GitHub, X 等）およびお問い合わせフォーム |
| `/404` | 404 ページ | 存在しない URL アクセス時の案内・トップへの戻りリンク |

### お問い合わせ機能の設計（GitHub Pages 対応）
GitHub Pages はバックエンドを持たないため、お問い合わせは以下のいずれか（または併用）で実装する。

1. **推奨案（外部フォームエンドポイント）**: Formspree や Web3Forms などの静的サイト向けフォームサービスへ `POST` 送信するフォーム UI を `/contact` に設置する（スパム対策として honeypot フィールド等を併用）。
2. **代替案**: Google Forms への外部リンク／埋め込み、または SNS DM・公開用メールアドレス（`mailto:`）への導線。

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
│   ├── favicon.svg
│   ├── og-default.png           # デフォルト OGP 画像
│   └── robots.txt
├── src/
│   ├── assets/
│   │   ├── profile/             # プロフィール画像
│   │   └── works/               # 制作実績サムネイル・スクリーンショット
│   ├── components/
│   │   ├── Header.astro         # グローバルナビゲーション
│   │   ├── Footer.astro         # コピーライト・SNSリンク
│   │   ├── WorkCard.astro       # 制作実績カード
│   │   ├── BlogCard.astro       # ブログ記事カード
│   │   ├── SocialLinks.astro    # SNS アイコン・リンク一覧
│   │   └── ContactForm.astro    # お問い合わせフォーム
│   ├── content/
│   │   ├── works/               # 制作実績 Markdown
│   │   └── blog/                # ブログ記事 Markdown
│   ├── content.config.ts        # Content Collections スキーマ定義
│   ├── data/
│   │   ├── site.ts              # サイト名・説明・URL・ナビ定義
│   │   └── profile.ts           # プロフィール・スキル・SNS リンク定義
│   ├── layouts/
│   │   ├── BaseLayout.astro     # HTML 骨格・SEO/OGP・Header/Footer
│   │   └── ArticleLayout.astro  # Works / Blog 詳細ページ用レイアウト
│   ├── utils/
│   │   ├── url.ts               # BASE_URL 解決・アクティブ判定・日付整形
│   │   └── content.ts           # Works / Blog 取得・下書き除外・並び替え
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── contact.astro
│   │   ├── 404.astro
│   │   ├── works/
│   │   │   ├── index.astro
│   │   │   └── [slug].astro
│   │   └── blog/
│   │       ├── index.astro
│   │       └── [slug].astro
│   └── styles/
│       └── global.css           # Tailwind 読み込み・ベーススタイル
├── AGENTS.md
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

---

## 5. コンテンツスキーマ設計

Astro Content Collections（`src/content.config.ts`）で以下のスキーマを定義する。

### 5.1 `works` コレクション（制作実績）

| フィールド | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `title` | `string` | 必須 | 制作物タイトル |
| `description` | `string` | 必須 | 一覧カード・meta description 用の短い説明 |
| `publishedAt` | `date` | 必須 | 公開日または制作時期 |
| `tags` | `string[]` | 必須 | 使用技術・カテゴリ（例: `["Astro", "TypeScript"]`） |
| `thumbnail` | `image() \| string` | 任意 | サムネイル画像 |
| `repoUrl` | `string (url)` | 任意 | GitHub リポジトリ URL |
| `demoUrl` | `string (url)` | 任意 | 公開サイト・デモ URL |
| `featured` | `boolean` | 任意（default: `false`） | トップページへのピックアップ表示フラグ |
| `draft` | `boolean` | 任意（default: `false`） | 下書きフラグ（本番ビルド除外） |

### 5.2 `blog` コレクション（ブログ記事）

| フィールド | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `title` | `string` | 必須 | 記事タイトル |
| `description` | `string` | 必須 | 記事の要約・meta description |
| `publishedAt` | `date` | 必須 | 公開日 |
| `updatedAt` | `date` | 任意 | 最終更新日 |
| `tags` | `string[]` | 任意（default: `[]`） | 記事タグ |
| `draft` | `boolean` | 任意（default: `false`） | 下書きフラグ（本番ビルド除外） |

---

## 6. UI / デザイン・非機能要件

### レイアウト・レスポンシブ
- 最大コンテンツ幅を `max-w-4xl`〜`max-w-5xl` 程度に収め、可読性を重視する。
- ブレークポイントはモバイル（`< 640px`）、タブレット（`640px〜1024px`）、デスクトップ（`>= 1024px`）で破綻しない設計にする。
- モバイル画面ではヘッダーナビゲーションが折り返し・メニュー展開等で操作しやすいようにする。

### アクセシビリティ・SEO
- 全ページで `<title>`、`<meta name="description">`、OGP（`og:title`, `og:description`, `og:type`, `og:image`, `og:url`）、canonical URL を出力する。
- `@astrojs/sitemap` によるサイトマップ生成と `public/robots.txt` を配置する。
- キーボードフォーカス時のアウトラインを維持し、画像には適切な `alt` 属性を付与する。
- ブログ本文・制作実績詳細の Markdown 表示には読みやすいタイポグラフィ（`@tailwindcss/typography` または専用スタイル）を適用する。

### パフォーマンス
- 画像は Astro の `<Image />` 最適化を活用し、不要なクライアント JS を最小化する。
- Lighthouse（Performance / Accessibility / Best Practices / SEO）で高スコア（90 以上目安）を目指す。

---

## 7. デプロイ・CI/CD 設計（GitHub Pages）

### `astro.config.mjs` の設定方針
- **ユーザーサイト（`https://<username>.github.io`）またはカスタムドメインの場合**:
  - `site: 'https://<username>.github.io'`（またはカスタムドメイン）
  - `base` は指定不要（`/`）
- **プロジェクトサイト（`https://<username>.github.io/<repo>/`）の場合**:
  - `site: 'https://<username>.github.io'`
  - `base: '/<repo>'`
  - 内部リンク生成用のヘルパー関数を用意し、サブパス環境でもリンク切れしないようにする。

### GitHub Actions ワークフロー（`.github/workflows/deploy.yml`）
- トリガー: `main` ブランチへの push および手動実行（`workflow_dispatch`）
- 処理フロー:
  1. リポジトリチェックアウト & Node.js セットアップ
  2. `npm ci`
  3. `npx astro check`（型・テンプレート検証）
  4. `npm run build`（`dist/` 生成）
  5. `actions/upload-pages-artifact` → `actions/deploy-pages` で GitHub Pages へ公開

---

## 8. 設定確定項目・今後のカスタマイズ項目

### 確定・反映済み
- [x] GitHub ユーザー名および公開 URL 形態: `mskk0803` / プロジェクトサイト（`https://mskk0803.github.io/my_site/`、`base: '/my_site'`）
- [x] サイトタイトル・著者名の初期値: `mskk0803 — Portfolio & Blog`（`src/data/site.ts` / `src/data/profile.ts` で随時変更可能）
- [x] デザインの雰囲気・カラーパレット: 温かみのあるニュートラル背景（`stone-50`）＋深いティールアクセント（`teal-700`）
- [x] お問い合わせフォーム方式: 静的サイト向け外部フォームエンドポイント方式（`src/data/profile.ts` の `contact.formEndpoint` 設定で即時有効化、未設定時は案内＋SNS 導線を表示）

### 今後必要に応じてカスタマイズする項目
- [ ] プロフィール詳細・SNS リンク追加（X / Zenn 等）を `src/data/profile.ts` に反映
- [ ] `src/data/profile.ts` の `contact.formEndpoint` に Formspree 等のフォーム URL を設定
- [ ] サンプルの制作実績・ブログ記事を実データに差し替え・追記
