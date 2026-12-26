---
title: "個人ポートフォリオ兼ブログサイト（my_site）"
description: "Astro・TypeScript・Tailwind CSS で構築し、GitHub Pages に自動デプロイする完全静的ポートフォリオ＆ブログ基盤。"
publishedAt: 2026-12-26
tags: ["Astro", "TypeScript", "Tailwind CSS", "GitHub Pages"]
thumbnail: "../../assets/works/my-site.png"
repoUrl: "https://github.com/mskk0803/my_site"
demoUrl: "https://mskk0803.github.io/my_site/"
featured: true
draft: false
---

## 概要

制作実績（Works）と技術メモ（Blog）を一元管理するために設計・構築した個人サイトです。サーバーサイド実行を持たない完全静的サイト（SSG）として設計し、GitHub Pages 上で運用コストゼロで公開できる構成を目指しました。

## 設計・工夫したポイント

- **型安全なコンテンツ管理**: Astro Content Collections と Zod スキーマを用い、Markdown のフロントマターをビルド時に検証しています。
- **サブパス配信への完全対応**: GitHub Pages のプロジェクトページ（`/my_site/`）でも内部リンクや OGP・favicon が壊れないよう、`BASE_URL` 解決ヘルパーで統一しています。
- **軽量なフロントエンド**: クライアント JavaScript はモバイルメニューとお問い合わせフォームの最小限のみに抑え、高速な表示とアクセシビリティを両立しました。
- **CI/CD 自動化**: `main` ブランチへの push を契機に `astro check` → `npm run build` → GitHub Pages デプロイまで自動実行します。

## 技術スタック

| 領域 | 技術 |
| --- | --- |
| フレームワーク | Astro（Static Output） |
| 言語 | TypeScript（strict） |
| スタイリング | Tailwind CSS v4 + `@tailwindcss/typography` |
| ホスティング | GitHub Pages + GitHub Actions |
