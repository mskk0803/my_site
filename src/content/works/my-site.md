---
title: "個人ポートフォリオサイト（my_site）"
description: "プログラミング制作物・イラスト・その他創作をモノトーンのギャラリー形式で展示する Astro 製静的ポートフォリオ。"
category: "programming"
publishedAt: 2026-12-27
tags: ["Astro", "TypeScript", "Tailwind CSS", "GitHub Pages"]
medium: "Web / SSG"
thumbnail: "../../assets/works/my-site.png"
repoUrl: "https://github.com/mskk0803/my_site"
demoUrl: "https://mskk0803.github.io/my_site/"
featured: true
draft: false
---

## 概要

プログラミングで作った制作物、描いたイラスト、その他創作物をジャンル別に展示するために構築した個人ポートフォリオサイトです。作品の色や雰囲気が主役になるよう、サイト全体の UI は白・黒・グレーのモノトーン基調で設計しました。

## 設計・工夫したポイント

- **ジャンル別の見せ方**: プログラミング作品は技術タグ付きカード、イラスト作品は画像中心のギャラリー風表示へとジャンルに応じて見せ方を最適化しています。
- **型安全なコンテンツ管理**: Astro Content Collections と Zod スキーマで、`category`・`tags`・サムネイル画像をビルド時に検証しています。
- **完全静的出力と自動デプロイ**: GitHub Actions で `astro check` → `npm run build` → GitHub Pages デプロイを自動化しています。
