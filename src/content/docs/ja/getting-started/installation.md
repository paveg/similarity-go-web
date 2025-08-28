---
title: インストール
description: システムにsimilarity-goをインストールする方法
---

## 前提条件

similarity-goをインストールする前に、以下の要件を満たしていることを確認してください：

- システムにGo 1.24.5以降がインストールされていること
- ターミナルまたはコマンドプロンプトへのアクセス

## インストール方法

### 方法1: ソースからのインストール（推奨）

リポジトリをクローンしてソースからビルドします：

```bash
# リポジトリをクローン
git clone https://github.com/paveg/similarity-go.git
cd similarity-go

# バイナリをビルド
go build -o bin/similarity-go

# またはMakeコマンドを使用
make build        # 現在のプラットフォーム用ビルド
make build-all    # 全プラットフォーム用クロスコンパイル
make install      # $GOPATH/binにインストール
```

### 方法2: Go Install

go installを使用して直接インストール：

```bash
go install github.com/paveg/similarity-go@latest
```

### 方法3: プリビルドバイナリのダウンロード

[リリースページ](https://github.com/paveg/similarity-go/releases)からプリビルドバイナリをダウンロード：

1. リリースページにアクセス
2. お使いのOSとアーキテクチャに適したバイナリをダウンロード
3. アーカイブを展開
4. バイナリをPATHに含まれているディレクトリに移動

## インストールの確認

インストール後、similarity-goが正しく動作することを確認します：

```bash
./bin/similarity-go --version
```

次のような出力が表示されるはずです：

```
similarity-go version 1.0.0
```

## 次のステップ

similarity-goがインストールされたので、以下を実行できます：

1. [クイックスタートガイド](/ja/getting-started/quick-start/)に従って最初の解析を実行
2. 高度な使用方法について[CLIコマンド](/ja/api/commands/)を学習
3. 動作をカスタマイズするために[設定オプション](/ja/api/configuration/)を探索

## トラブルシューティング

### コマンドが見つからない

"command not found"エラーが発生した場合は、以下を確認してください：

1. バイナリがPATHに含まれているディレクトリにあることを確認
2. バイナリに実行権限があることを確認：`chmod +x similarity-go`
3. GoのbinディレクトリがPATHに含まれていることを確認：`export PATH=$PATH:$(go env GOPATH)/bin`

### ビルドエラー

ソースからのインストール時にビルドエラーが発生した場合：

1. Go 1.24.5以降があることを確認：`go version`
2. 必要に応じてGoのインストールを更新
3. モジュールキャッシュをクリア：`go clean -modcache`
4. 再度ビルドを試行
