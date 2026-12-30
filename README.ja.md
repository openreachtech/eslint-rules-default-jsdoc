# eslint-rules-default-jsdoc

## Language

* [English](./README.md)
* [日本語](./README.ja.md)

## Overview

此のパッケージは、ESLint JSDoc plugin の全ルールを明示されたディフォルトオプションと共に提供します。

他の ESLint 構成リポジトリの基本ルールセットとして使用すると、すべてのルールが機能します。無効にしたいルールは、各ルールを明示的にオフにする必要があります。

プラグインで deprecated となったルールは、エクスポートされるルールセットに含めません。そのため、ルール数はプラグイン本体より少なくなります。それらのディフォルトオプションは `rules/deprecated.js` に記録し、`deprecated` としてエクスポートします。2 つのルールセットを合わせるとプラグインの全ルールを網羅します。

`jsdoc/text-escaping` はオプションを選ぶ必要があるためオフにしています。`escapeHTML` と `escapeMarkdown` がともに `false` だと ESLint はすべての JSDoc ブロックを報告します。どちらかを `true` にしてオンにしてください。

`jsdoc/no-unnecessary-type-assertion` は型情報を必要とします。型情報がないと警告を出すだけで何も検査しないため `off` にしています。`typescript-eslint` の型情報を使って検査するファイルでは有効にしてください。

此のパッケージは、Flat Config 専用です。

## Usage

### Installing

ESLint v10 以降と一緒に此のパッケージをインストールします。

```sh
npm install --save-dev \
  eslint \
  @openreachtech/eslint-rules-default-jsdoc
```

### Configuring

`eslint.config.js` ファイルに、`@openreachtech/eslint-rules-default-jsdoc` をインポートし、それを使用するためのすべてのルールを含めます。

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
          allowWhitespace: true, // false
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
          startLines: 1, // 0
          endLines: 0,
          applyToEndTag: true,
          tags: {},
        },
      ],
    },
  },
]
```

## Track of Changes with Line Comments

各 ESLint Config パッケージでディフォルトの値を上書きする時は、ディフォルトの値をラインコメントで残しておく方法がお薦めです。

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

## License

このプロジェクトは Apache License 2.0 に基づいてリリースされています。

此方をご覧ください → [LICENSE](./LICENSE)

## Contributing

バグレポート、機能リクエスト、ルールセットの貢献を歓迎します。

GitHub Issues または Pull Request を通じてお気軽にご提案ください。

私たちはユーザーの期待に応えるよう活動しており、貢献を高く評価します。

```sh
% git clone https://github.com/openreachtech/eslint-rules-default-jsdoc.git
% cd eslint-rules-default-jsdoc
% npm install
% npm run lint
% npm test
```

## Authors

* [Open Reach Tech株式会社](https://openreach.tech)
