# AGENTS.md

このリポジトリ（`my_site`）で作業する AI エージェントおよび開発者向けの運用ガイドラインです。

## 1. プロジェクト概要

- **目的**: 個人ポートフォリオサイト（プログラミング制作物・イラスト・その他創作の展示）
- **技術スタック**: Astro / TypeScript / Tailwind CSS
- **配信方式**: 静的サイト生成（SSG）による GitHub Pages ホスティング（`https://mskk0803.github.io/my_site/`）
- **主要ページ**:
  - トップページ（ヒーロー・ジャンル導線・イラストギャラリー抜粋・開発/その他創作ピックアップ・SNS リンク）
  - 制作物・作品 / Works（`programming` / `illustration` / `other` のジャンル別タブ切替一覧・作品詳細）
  - プロフィール / About（自己紹介・SNS リンク・スキル・活動履歴）

## 2. 参照ドキュメント

作業前に以下を確認し、設計や進捗と矛盾しないように実装してください。

- 設計書: `docs/design.md`
- タスク管理: `docs/tasks.md`

仕様や構成に重要な変更を加えた場合は、コードと同時に `docs/design.md` および `docs/tasks.md` も更新してください。

## 3. 開発コマンド（標準構成）

```bash
npm install          # 依存関係のインストール
npm run dev          # ローカル開発サーバー起動（http://localhost:4321/my_site/）
npm run build        # 本番用静的ビルド（dist/ に出力）
npm run preview      # ビルド済み成果物のローカル確認
npx astro check      # Astro / TypeScript 型チェック
```

> 変更完了前は最低限 `npx astro check` と `npm run build` がエラーなく通ることを確認してください。

## 4. ディレクトリ規約

```text
.
├── AGENTS.md
├── docs/
│   ├── design.md        # 設計書
│   └── tasks.md         # 実装タスク・進捗
├── public/              # 静的アセット（favicon, og-default.png, robots.txt 等）
├── src/
│   ├── assets/works/    # 最適化対象の作品画像（astro:assets 用）
│   ├── components/      # 再利用可能な UI コンポーネント
│   ├── content/works/   # Content Collections（works）
│   ├── data/            # サイト情報・プロフィール・ジャンル定義・SNS リンク
│   ├── layouts/         # 共通ページレイアウト
│   ├── pages/           # ルーティングに対応するページ
│   ├── styles/          # グローバル CSS / Tailwind 設定
│   └── utils/           # BASE_URL 解決・コンテンツ取得ユーティリティ
└── .github/
    └── workflows/       # GitHub Pages デプロイ用ワークフロー
```

## 5. 実装・コーディング規約

### Astro / 静的サイト制約
- GitHub Pages 向けの **完全静的出力**（`output: 'static'`）を前提とします。サーバーサイド実行（SSR・API ルート）に依存する実装は行わないでください。
- お問い合わせフォームやブログ機能は持たず、外部連絡・発信はトップ・About・フッターの SNS リンクへ集約します。
- GitHub Pages のプロジェクトページ（`base: '/my_site'`）でのサブパス配信を前提に、内部リンクやアセット参照は `src/utils/url.ts` の `withBase()` を通して記述してください。
- 不要なクライアント側 JavaScript を増やさず、インタラクションが必要な箇所（モバイルメニュー、Works ジャンルタブ切替、画像拡大ダイアログ）のみ最小限の `<script>` を使用してください。

### TypeScript
- `strict` モードを前提とし、`any` の使用は避けてください。
- 作品データ（Works）は Astro Content Collections のスキーマ（Zod）で型安全に管理してください。

### スタイリング・UI
- スタイリングは原則 Tailwind CSS のユーティリティクラスを使用してください。
- **モノトーン（白・黒・グレー）基調のギャラリーデザイン**を維持し、イラストや制作物そのものの色彩が主役になるようにしてください。
- モバイルファーストでレスポンシブ対応を行い、セマンティックな HTML とアクセシビリティ（`alt` 属性、フォーカス可視化、コントラスト比）を守ってください。

### セキュリティ・リポジトリ管理
- API キー、非公開の個人情報、秘密トークン等をリポジトリにコミットしないでください。
- 公開して問題ない情報のみを `src/data/` や `src/content/` に記載してください。

## 6. 作業の進め方

1. `docs/tasks.md` から対象タスクを確認する。
2. `docs/design.md` の仕様・スキーマ・ページ設計に沿って実装する。
3. `npx astro check` と `npm run build` で検証する。
4. 完了したタスクのチェックボックスを `docs/tasks.md` で更新する。
5. 設計変更が発生した場合は `docs/design.md` に反映する。
