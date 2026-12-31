# eslint-rules-default-jsdoc

此のパッケージは ESLint の JSDoc plugin の全ルールをディフォルトオプションと共に提供します。

## 言語

* [English](./README.md)
* [日本語](./README.ja.md)

## 概要

他の ESLint 構成リポジトリの基本ルールセットとして使用すると、すべてのルールが機能します。無効にしたいルールは、各ルールを明示的にオフにする必要があります。

プラグインで deprecated となったルールは、エクスポートされるルールセットに含めません。そのため、ルール数はプラグイン本体より少なくなります。それらのディフォルトオプションは `rules/deprecated.js` に記録し、`deprecated` としてエクスポートします。2 つのルールセットを合わせるとプラグインの全ルールを網羅します。

`jsdoc/text-escaping` はオプションを選ぶ必要があるためオフにしています。`escapeHTML` と `escapeMarkdown` がともに `false` だと ESLint はすべての JSDoc ブロックを報告します。どちらかを `true` にしてオンにしてください。

`jsdoc/no-unnecessary-type-assertion` は型情報を必要とします。型情報がないと警告を出すだけで何も検査しないため `off` にしています。`typescript-eslint` の型情報を使って検査するファイルでは有効にしてください。

此のパッケージは、Flat Config 専用です。

## インストール

ESLint v10 以降が必要です。

```sh
npm install --save-dev \
  eslint \
  @openreachtech/eslint-rules-default-jsdoc
```

ES モジュール（`"type": "module"`）です。ESM の `import` 構文でインポートしてください。

## 使い方

### 設定

`eslint.config.js` ファイルで `@openreachtech/eslint-rules-default-jsdoc` をインポートしルールセットを展開して変更するルールを上書きします。

```js
// eslint.config.js
import jsdocPlugin from '@openreachtech/eslint-rules-default-jsdoc'

export default [
  {
    ...jsdocPlugin,

    rules: {
      ...jsdocPlugin.rules,

      'jsdoc/no-multi-asterisks': [
        'error',
        {
          allowWhitespace: true, // false <--- ✅
          preventAtEnd: true,
          preventAtMiddleLines: true,
        },
      ],
      'jsdoc/tag-lines': [
        'error',
        'never',
        {
          count: 1,
          maxBlockLines: null,
          startLines: 1, // 0 <--- ✅
          endLines: 0,
          applyToEndTag: true,
          tags: {},
        },
      ],
    },
  },
]
```

### 行コメントでの変更の記録

各 ESLint Config パッケージでディフォルトの値を上書きする時は上の例で `✅` を付けた箇所のようにディフォルトの値をラインコメントで残しておく方法がお薦めです。

## コントリビューション

バグレポートや機能リクエストおよびルールセットの貢献を歓迎します。

GitHub Issues または Pull Request を通じてお気軽にご提案ください。

私たちはユーザーの期待に応えるよう活動していて貢献を高く評価します。

```sh
git clone https://github.com/openreachtech/eslint-rules-default-jsdoc.git
cd eslint-rules-default-jsdoc
npm install
npm run lint
npm test
```

## ライセンス

本プロジェクトは Apache License 2.0 で公開されています。

詳細は [LICENSE ファイル](./LICENSE) を参照してください。

## 開発者

[Open Reach Tech Inc.](https://openreach.tech)

## 著作権

© 2024 Open Reach Tech Inc.
