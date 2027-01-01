# eslint-rules-default-jsdoc

This package provides all rules of the ESLint JSDoc plugin with their default options.

## Language

* [English](./README.md)
* [日本語](./README.ja.md)

## Overview

If this package is used as a base ruleset in another ESLint config repository, all rules
are enabled by default. You must explicitly turn off each rule that you want to disable.

Rules deprecated in the plugin are not included in the exported ruleset, so it holds
fewer rules than the plugin itself. Their default options are documented in
`rules/deprecated.js` and exported as `deprecated`. The two rulesets together cover
every rule of the plugin.

One rule needs an option to be chosen: `jsdoc/text-escaping`. With `escapeHTML` and
`escapeMarkdown` both `false`, ESLint reports every JSDoc block, so it is turned off.
Turn it on with one of them set to `true`.

`jsdoc/no-unnecessary-type-assertion` needs type information. It only warns and checks
nothing without it, so it is turned off. Turn it on for files linted with type information
of `typescript-eslint`.

This package is only for Flat Config.

## Installation

Requires ESLint v10 or later.

```sh
npm install --save-dev \
  eslint \
  @openreachtech/eslint-rules-default-jsdoc
```

It is an ES module (`"type": "module"`); import it with ESM `import` syntax.

## Usage

### Configuring

In your `eslint.config.js` file, import `@openreachtech/eslint-rules-default-jsdoc`, spread the ruleset and override the rules to change.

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

### Track of Changes with Line Comments

When overwriting default values in each ESLint Config package, we recommend leaving the default values as line comments, as marked with `✅` in the example above.

## Contribution

Bug reports, feature requests, and ruleset contributions are welcome.

Please feel free to contact us through GitHub Issues or Pull Requests.

We strive to meet user expectations and your contributions are highly appreciated!

```sh
git clone https://github.com/openreachtech/eslint-rules-default-jsdoc.git
cd eslint-rules-default-jsdoc
npm install
npm run lint
npm test
```

## License

This project is released under the Apache License 2.0.

For more details, please see [in the LICENSE file](./LICENSE).

## Developer

[Open Reach Tech Inc.](https://openreach.tech)

## Copyright

© 2024 Open Reach Tech Inc.
