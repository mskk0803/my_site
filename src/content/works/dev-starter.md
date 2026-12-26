---
title: "開発環境セットアップ自動化テンプレート（サンプル実績）"
description: "新しい個人リポジトリを立ち上げる際の設計書・タスク管理・CI ワークフローを標準化したスターターテンプレート。"
publishedAt: 2026-10-08
tags: ["GitHub Actions", "CLI", "DX"]
thumbnail: "../../assets/works/dev-starter.png"
repoUrl: "https://github.com/mskk0803"
featured: true
draft: false
---

## 概要

個人開発をスムーズに立ち上げるため、ドキュメント構造（`AGENTS.md` / `docs/design.md` / `docs/tasks.md`）と品質チェック用の CI パイプラインをまとめたテンプレートプロジェクトです。

## 主な特徴

- **ドキュメント駆動の開発フロー**: 最初に要件・設計・タスクを明文化してから実装に入ることで、仕様のブレを防ぎます。
- **自動品質ゲート**: Pull Request や push ごとに型チェックとビルドを自動実行し、壊れた状態でのマージを防止します。
- **再利用しやすい構成**: 特定フレームワークに過度に依存せず、静的サイトから小規模アプリまで横展開できます。
