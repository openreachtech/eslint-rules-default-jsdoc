import jsdocPlugin from './lib/index.js'

/**
 * ESLint Config
 *
 * @type {Array<import('eslint').Linter.Config>}
 */
export default [
  jsdocPlugin,

  /*
   * The existing code is not written as the exported ruleset asks yet.
   * lib/index.js is left out, so that the exported ruleset is validated on it.
   */
  {
    ignores: [
      'lib/index.js',
    ],
    rules: {
      'jsdoc/no-types': [
        'off', // 'error'
      ],
      'jsdoc/prefer-import-tag': [
        'off', // 'error'
      ],
      'jsdoc/require-description-complete-sentence': [
        'off', // 'error'
      ],
      'jsdoc/require-example': [
        'off', // 'error'
      ],
      'jsdoc/require-file-overview': [
        'off', // 'error'
      ],
      'jsdoc/tag-lines': [
        'off', // 'error'
      ],
      'jsdoc/type-formatting': [
        'off', // 'error'
      ],
    },
  },
]
