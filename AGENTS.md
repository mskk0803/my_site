# AGENTS.md

このリポジトリ（`my_site`）で作業する AI エージェントおよび開発者向けの運用ガイドラインです。

## 1. プロジェクト概要

- **目的**: 個人ポートフォリオ兼ブログサイト
- **技術スタック**: Astro / TypeScript / Tailwind CSS
- **配信方式**: 静的サイト生成（SSG）による GitHub Pages ホスティング
- **主要ページ**:
  - トップページ（ヒーロー・概要・最新コンテンツへの導線）
  - プロフィール / About
  - 制作実績 / Works（一覧・詳細）
  - ブログ / Blog（一覧・記事詳細）
  - お問い合わせ / Contact・SNS リンク

## 2. 参照ドキュメント

作業前に以下を確認し、設計や進捗と矛盾しないように実装してください。

- 設計書: `docs/design.md`
- タスク管理: `docs/tasks.md`

仕様や構成に重要な変更を加えた場合は、コードと同時に `docs/design.md` および `docs/tasks.md` も更新してください。

## 3. 開発コマンド（標準構成）

Astro プロジェクト初期化後は、以下のコマンドを標準として使用します。

```bash
npm install          # 依存関係のインストール
npm run dev          # ローカル開発サーバー起動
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
├── public/              # 静的アセット（favicon, robots.txt 等）
├── src/
│   ├── assets/          # 最適化対象の画像等（astro:assets 用）
│   ├── components/      # 再利用可能な UI コンポーネント
│   ├── content/         # Content Collections（works, blog）
│   ├── data/            # プロフィール・SNSリンク等の構造化データ
│   ├── layouts/         # 共通ページレイアウト
│   ├── pages/           # ルーティングに対応するページ
│   └── styles/          # グローバル CSS / Tailwind 設定
└── .github/
    └── workflows/       # GitHub Pages デプロイ用ワークフロー
```

## 5. 実装・コーディング規約

### Astro / 静的サイト制約
- GitHub Pages 向けの **完全静的出力**（`output: 'static'`）を前提とします。サーバーサイド実行（SSR・API ルート）に依存する実装は行わないでください。
- お問い合わせフォームは静的サイトから利用可能な外部フォームサービス（Formspree 等）またはメール・SNS リンク方式を採用します。
- GitHub Pages のプロジェクトページ（サブパス配信）になる可能性を考慮し、内部リンクやアセット参照は `import.meta.env.BASE_URL` や Astro の設定（`site` / `base`）と整合する形にしてください。
- 不要なクライアント側 JavaScript を増やさず、インタラクションが必要な箇所のみ最小限の `<script>` または Island を使用してください。

### TypeScript
- `strict` モードを前提とし、`any` の使用は避けてください。
- コンテンツ（Works / Blog）は Astro Content Collections のスキーマ（Zod）で型安全に管理してください。

### スタイリング・UI
- スタイリングは原則 Tailwind CSS のユーティリティクラスを使用してください。
- モバイルファーストでレスポンシブ対応を行ってください。
- セマンティックな HTML（`header`, `nav`, `main`, `article`, `footer`, 適切な見出し階層 `h1`〜`h3`）とアクセシビリティ（`alt` 属性、フォーカス可視化、コントラスト比）を守ってください。

### セキュリティ・リポジトリ管理
- API キー、メールアドレス以外の個人情報、フォーム管理用の秘密トークン等をリポジトリにコミットしないでください。
- 公開して問題ない情報のみを `src/data/` や `src/content/` に記載してください。

## 6. 作業の進め方

1. `docs/tasks.md` から対象タスクを確認する。
2. `docs/design.md` の仕様・スキーマ・ページ設計に沿って実装する。
3. `npx astro check` と `npm run build` で検証する。
4. 完了したタスクのチェックボックスを `docs/tasks.md` で更新する。
5. 設計変更が発生した場合は `docs/design.md` に反映する。
