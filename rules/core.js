import jsdocPlugin from 'eslint-plugin-jsdoc'

/**
 * NOTE: check-examples is taken out of the preset,
 * because the rule is exported by rules/deprecated.js instead.
 */
const {
  'jsdoc/check-examples': checkExamplesRule,
  ...presetRules
} = jsdocPlugin.configs['flat/all-error'].rules

export default {
  plugins: {
    jsdoc: jsdocPlugin,
  },
  rules: {
    ...presetRules,

    'jsdoc/check-access': [
      'error',
    ],
    'jsdoc/check-alignment': [
      'error',
      {
        ignoreEmptyLines: false,
        innerIndent: 1,
      },
    ],
    'jsdoc/check-indentation': [
      'error',
      {
        allowIndentedSections: false,
        allowNoSpaceAfterAsterisk: false,
        excludeTags: [
          'example',
        ],
      },
    ],
    'jsdoc/check-line-alignment': [
      'error',
      'never',
      {
        tags: [
          'param',
          'arg',
          'argument',
          'property',
          'prop',
          'returns',
          'return',
        ],
        customSpacings: {
          postDelimiter: 1,
          postTag: 1,
          postType: 1,
          postName: 1,
          postHyphen: 1,
        },
        disableWrapIndent: false,
        preserveMainDescriptionPostDelimiter: false,
        wrapIndent: '',
      },
    ],
    'jsdoc/check-param-names': [
      'error',
      {
        allowCommentedOutParams: false,
        allowExtraTrailingParamDocs: false,
        badParamNames: false,
        badParamOrder: true,
        checkDestructured: true,
        checkRestProperty: false,
        checkTypesPattern: '/^(?:[oO]bject|[aA]rray|PlainObject|Generic(?:Object|Array))$/',
        duplicateParams: true,
        enableFixer: false,
        extraParams: false,
        disableExtraPropertyReporting: false,
        disableMissingParamChecks: false,
        disallowedRootTypes: [],
        useDefaultObjectProperties: false,
      },
    ],
    'jsdoc/check-property-names': [
      'error',
      {
        disallowedRootTypes: [],
        enableFixer: false,
      },
    ],
    'jsdoc/check-syntax': [
      'error',
      {
        enableFixer: false,
      },
    ],
    'jsdoc/check-tag-names': [
      'error',
      {
        definedTags: [],
        enableFixer: true,
        inlineTags: [
          'link',
          'linkcode',
          'linkplain',
          'tutorial',
          'inheritDoc',
          'label',
          'include',
          'includeCode',
        ],
        jsxTags: false,
        typed: false,
      },
    ],
    'jsdoc/check-template-names': [
      'error',
    ],
    'jsdoc/check-types': [
      'error',
      {
        noDefaults: false,
        unifyParentAndChildTypeChecks: false,
        exemptTagContexts: [],
      },
    ],
    'jsdoc/check-values': [
      'error',
      {
        // allowedAuthors: null, // The schema accepts an array only
        // allowedLicenses: null, // The schema accepts an array or a boolean only
        numericOnlyVariation: false,
        licensePattern: '/([^\n\r]*)/gv',
      },
    ],
    'jsdoc/convert-to-jsdoc-comments': [
      'error',
      {
        allowedPrefixes: [
          '@ts-',
          '@license',
          '@license-end',
          'istanbul ',
          'c8 ',
          'v8 ',
          'eslint',
          'prettier-',
          'global ',
          'globals ',
          'exported ',
        ],
        contexts: [],
        contextsAfter: [],
        contextsBeforeAndAfter: [
          'VariableDeclarator',
          'TSPropertySignature',
          'PropertyDefinition',
        ],
        enableFixer: true,
        enforceJsdocLineStyle: 'multi',
        lineOrBlockStyle: 'both',
      },
    ],
    'jsdoc/empty-tags': [
      'error',
      {
        tags: [],
      },
    ],
    'jsdoc/escape-inline-tags': [
      'error',
      {
        allowedInlineTags: [],
        enableFixer: false,
        fixType: 'backslash',
      },
    ],
    'jsdoc/implements-on-classes': [
      'error',
      {
        contexts: [
          'ArrowFunctionExpression',
          'FunctionDeclaration',
          'FunctionExpression',
        ],

        /*
         * NOTE: There is no default, and the rule only reports without it.
         * Either `'remove'` or `'type'` would make `--fix` rewrite the tag.
         */
        // fix: undefined,
      },
    ],
    'jsdoc/imports-as-dependencies': [
      'error',
      {
        dependencies: true,
        devDependencies: true,
        peerDependencies: false,
      },
    ],
    'jsdoc/informative-docs': [
      'error',
      {
        aliases: {
          a: [
            'an',
            'our',
          ],
        },
        excludedTags: [],
        uselessWords: [
          'a',
          'an',
          'i',
          'in',
          'of',
          's',
          'the',
        ],
      },
    ],
    'jsdoc/lines-before-block': [
      'error',
      {
        checkBlockStarts: false,
        excludedTags: [
          'type',
        ],
        ignoreSameLine: true,
        ignoreSingleLines: true,
        lines: 1,
      },
    ],
    'jsdoc/match-description': [
      'error',
      {
        /*
         * NOTE: Written here, it would override `settings.jsdoc.contexts`,
         * so it is left to the default.
         */
        // contexts: [
        //   'ArrowFunctionExpression',
        //   'FunctionDeclaration',
        //   'FunctionExpression',
        //   'TSDeclareFunction',
        // ],
        mainDescription: true,

        /*
         * NOTE: `match` belongs to the object form of `mainDescription`, which would replace `true`
         * and take the message from inside the object instead of `message` below.
         * Neither key has a default.
         */
        // mainDescription: {
        //   match: undefined,
        //   message: undefined,
        // },
        matchDescription: '^\\n?([A-Z`\\d_][\\s\\S]*[.?!`]\\s*)?$',
        message: 'JSDoc description does not satisfy the regex pattern.',
        nonemptyTags: true,
        tags: {},
      },
    ],
    'jsdoc/match-name': [
      'error',
      {
        match: [],
      },
    ],
    'jsdoc/multiline-blocks': [
      'error',
      {
        allowMultipleTags: true,
        minimumLengthForMultiline: Infinity,
        multilineTags: [
          '*',
        ],
        noFinalLineText: true,
        noMultilineBlocks: false,
        noSingleLineBlocks: false,
        noZeroLineText: true,
        // requireSingleLineUnderCount: null,
        /*
         * NOTE: The default is null, but the schema accepts a number only.
         * Therefore, we cannot give the default explicitly here.
         */
        singleLineTags: [
          'lends',
          'type',
        ],
      },
    ],
    'jsdoc/no-bad-blocks': [
      'error',
      {
        ignore: [
          'ts-check',
          'ts-expect-error',
          'ts-ignore',
          'ts-nocheck',
        ],
        preventAllMultiAsteriskBlocks: false,
      },
    ],
    'jsdoc/no-blank-block-descriptions': [
      'error',
    ],
    'jsdoc/no-blank-blocks': [
      'error',
      {
        enableFixer: false,
      },
    ],
    'jsdoc/no-defaults': [
      'error',
      {
        noOptionalParamNames: false,
        contexts: [
          'ArrowFunctionExpression',
          'FunctionDeclaration',
          'FunctionExpression',
        ],
      },
    ],
    'jsdoc/no-missing-syntax': [
      'error',
      {
        contexts: [],
      },
    ],
    'jsdoc/no-multi-asterisks': [
      'error',
      {
        allowWhitespace: false,
        preventAtEnd: true,
        preventAtMiddleLines: true,
      },
    ],
    'jsdoc/no-restricted-syntax': [
      'error',
      {
        contexts: [],
      },
    ],
    'jsdoc/no-types': [
      'error',
      {
        contexts: [
          'ArrowFunctionExpression',
          'FunctionDeclaration',
          'FunctionExpression',
          'TSDeclareFunction',
          'TSMethodSignature',
          'ClassDeclaration',
        ],
      },
    ],
    'jsdoc/no-undefined-types': [
      'error',
      {
        checkUsedTypedefs: false,
        definedTypes: [],
        disableReporting: false,
        markVariablesAsUsed: true,
      },
    ],

    /*
     * NOTE: Off by default, because the rule depends on a specific parser.
     * It needs type information of typescript-eslint,
     * and only warns without checking anything where it runs without that.
     * Turn it on where the files are linted with that information.
     */
    'jsdoc/no-unnecessary-type-assertion': [
      'off', // 'error'
      {
        checkLiteralConstAssertions: false,
        enableFixer: true,
        fixTypeChangingCasts: true,
        preferConstToLiteralTuples: false,
        treatAnyAsRedundant: false,
        typesToIgnore: [],
      },
    ],
    'jsdoc/normalize-see-links': [
      'error',
      {
        canonicalForm: 'pipe',
        enableFixer: true,
        wrapBareUrls: false,
      },
    ],
    'jsdoc/prefer-import-tag': [
      'error',
      {
        enableFixer: true,
        exemptTypedefs: true,
        outputType: 'namespaced-import',
      },
    ],
    'jsdoc/reject-any-type': [
      'error',
    ],
    'jsdoc/reject-function-type': [
      'error',
    ],
    'jsdoc/require-asterisk-prefix': [
      'error',
      'always',
      {
        tags: {
          always: [],
          any: [],
          never: [],
        },
      },
    ],
    'jsdoc/require-description': [
      'error',
      {
        checkConstructors: true,
        checkGetters: true,
        checkSetters: true,
        contexts: [
          'ArrowFunctionExpression',
          'FunctionDeclaration',
          'FunctionExpression',
        ],
        descriptionStyle: 'body',
        exemptedBy: [
          'inheritdoc',
        ],
        publicOnly: false,

        /*
         * NOTE: These keys belong to the object form of `publicOnly`,
         * which would replace `false` and limit the rule to exported code.
         */
        // publicOnly: {
        //   ancestorsOnly: false,
        //   cjs: true,
        //   esm: true,
        //   window: false,
        // },
      },
    ],
    'jsdoc/require-description-complete-sentence': [
      'error',
      {
        abbreviations: [],
        newlineBeforeCapsAssumesBadSentenceEnd: false,
        tags: [],
      },
    ],
    'jsdoc/require-example': [
      'error',
      {
        checkConstructors: true,
        checkGetters: false,
        checkSetters: false,
        contexts: [
          'ArrowFunctionExpression',
          'FunctionDeclaration',
          'FunctionExpression',
        ],
        enableFixer: true,
        exemptedBy: [
          'inheritdoc',
        ],
        exemptNoArguments: false,
      },
    ],
    'jsdoc/require-file-overview': [
      'error',
      {
        tags: {
          file: {
            initialCommentsOnly: true,
            mustExist: true,
            preventDuplicates: true,
          },
        },
      },
    ],
    'jsdoc/require-hyphen-before-param-description': [
      'error',
      'always',
      {
        tags: {},
      },
    ],
    'jsdoc/require-jsdoc': [
      'error',
      {
        checkAllFunctionExpressions: false,
        checkConstructors: true,
        checkGetters: true,
        checkSetters: true,
        contexts: [
          'ArrowFunctionExpression',
          'ClassDeclaration',
          'ClassExpression',
          'FunctionDeclaration',
          'FunctionExpression',
          'MethodDefinition',
        ],
        enableFixer: true,
        exemptEmptyConstructors: true,
        exemptEmptyFunctions: false,
        exemptOverloadedImplementations: false,
        fixerMessage: '',
        minLineCount: undefined,
        publicOnly: false,

        /*
         * NOTE: These keys belong to the object form of `publicOnly`,
         * which would replace `false` and limit the rule to exported code.
         */
        // publicOnly: {
        //   ancestorsOnly: false,
        //   cjs: true,
        //   esm: true,
        //   window: false,
        // },
        require: {
          ArrowFunctionExpression: false,
          ClassDeclaration: false,
          ClassExpression: false,
          FunctionDeclaration: true,
          FunctionExpression: false,
          MethodDefinition: false,
        },
        skipInterveningOverloadedDeclarations: true,
      },
    ],
    'jsdoc/require-next-description': [
      'error',
    ],
    'jsdoc/require-next-type': [
      'error',
    ],
    'jsdoc/require-param': [
      'error',
      {
        autoIncrementBase: 0,
        checkRestProperty: false,
        checkConstructors: true,
        checkGetters: false,
        checkSetters: false,
        checkDestructured: true,
        checkDestructuredRoots: true,
        checkTypesPattern: '/^(?:[oO]bject|[aA]rray|PlainObject|Generic(?:Object|Array))$/',

        /*
         * NOTE: Written here, it would override `settings.jsdoc.contexts`,
         * so it is left to the default.
         */
        // contexts: [
        //   'ArrowFunctionExpression',
        //   'FunctionDeclaration',
        //   'FunctionExpression',
        //   'TSDeclareFunction',
        // ],
        enableFixer: true,
        enableRootFixer: true,
        enableRestElementFixer: true,

        /*
         * NOTE: Omitted, it exempts `inheritDoc`, and `inheritdoc` too outside closure mode.
         * A written list applies in every mode, which no one value can express.
         */
        // exemptedBy: [
        //   'inheritDoc',
        //   'inheritdoc',
        // ],
        ignoreWhenAllParamsMissing: false,
        interfaceExemptsParamsCheck: false,
        unnamedRootBase: [
          'root',
        ],
        useDefaultObjectProperties: false,
        useObjectTypeForDestructuredRoots: false,
      },
    ],
    'jsdoc/require-param-description': [
      'error',
      {
        /*
         * NOTE: Written here, it would override `settings.jsdoc.contexts`,
         * so it is left to the default.
         */
        // contexts: [
        //   'ArrowFunctionExpression',
        //   'FunctionDeclaration',
        //   'FunctionExpression',
        //   'TSDeclareFunction',
        // ],
        defaultDestructuredRootDescription: 'The root object',
        publicOnly: false,

        /*
         * NOTE: These keys belong to the object form of `publicOnly`,
         * which would replace `false` and limit the rule to exported code.
         */
        // publicOnly: {
        //   ancestorsOnly: false,
        //   cjs: true,
        //   esm: true,
        //   window: false,
        // },
        setDefaultDestructuredRootDescription: false,
      },
    ],
    'jsdoc/require-param-name': [
      'error',
      {
        contexts: [
          'ArrowFunctionExpression',
          'FunctionDeclaration',
          'FunctionExpression',
        ],
      },
    ],
    'jsdoc/require-param-type': [
      'error',
      {
        /*
         * NOTE: Written here, it would override `settings.jsdoc.contexts`,
         * so it is left to the default.
         */
        // contexts: [
        //   'ArrowFunctionExpression',
        //   'FunctionDeclaration',
        //   'FunctionExpression',
        //   'TSDeclareFunction',
        // ],
        defaultDestructuredRootType: 'object',
        setDefaultDestructuredRootType: false,
      },
    ],
    'jsdoc/require-property': [
      'error',
    ],
    'jsdoc/require-property-description': [
      'error',
    ],
    'jsdoc/require-property-name': [
      'error',
    ],
    'jsdoc/require-property-type': [
      'error',
    ],
    'jsdoc/require-rejects': [
      'error',
      {
        contexts: [],
        exemptedBy: [
          'inheritdoc',
        ],
      },
    ],
    'jsdoc/require-returns': [
      'error',
      {
        checkConstructors: false,
        checkGetters: true,
        enableFixer: false,
        exemptedBy: [
          'inheritdoc',
        ],
        forceRequireReturn: false,
        forceReturnsWithAsync: false,
        publicOnly: false,

        /*
         * NOTE: These keys belong to the object form of `publicOnly`,
         * which would replace `false` and limit the rule to exported code.
         */
        // publicOnly: {
        //   ancestorsOnly: false,
        //   cjs: true,
        //   esm: true,
        //   window: false,
        // },
        contexts: [
          'ArrowFunctionExpression',
          'FunctionDeclaration',
          'FunctionExpression',
        ],
      },
    ],
    'jsdoc/require-returns-check': [
      'error',
      {
        exemptAsync: true,
        exemptGenerators: false,
        noNativeTypes: true,
        reportMissingReturnForUndefinedTypes: false,
      },
    ],
    'jsdoc/require-returns-description': [
      'error',
      {
        contexts: [
          'ArrowFunctionExpression',
          'FunctionDeclaration',
          'FunctionExpression',
        ],
        publicOnly: false,

        /*
         * NOTE: These keys belong to the object form of `publicOnly`,
         * which would replace `false` and limit the rule to exported code.
         */
        // publicOnly: {
        //   ancestorsOnly: false,
        //   cjs: true,
        //   esm: true,
        //   window: false,
        // },
      },
    ],
    'jsdoc/require-returns-type': [
      'error',
      {
        contexts: [
          'ArrowFunctionExpression',
          'FunctionDeclaration',
          'FunctionExpression',
        ],
      },
    ],
    'jsdoc/require-tags': [
      'error',
      {
        tags: [],
      },
    ],
    'jsdoc/require-template': [
      'error',
      {
        exemptedBy: [
          'inheritdoc',
        ],
        requireSeparateTemplates: false,
      },
    ],
    'jsdoc/require-template-description': [
      'error',
    ],
    'jsdoc/require-throws': [
      'error',
      {
        checkLocalCalls: false,
        exemptedBy: [
          'inheritdoc',
        ],
        contexts: [
          'ArrowFunctionExpression',
          'FunctionDeclaration',
          'FunctionExpression',
        ],
        publicOnly: false,

        /*
         * NOTE: These keys belong to the object form of `publicOnly`,
         * which would replace `false` and limit the rule to exported code.
         */
        // publicOnly: {
        //   ancestorsOnly: false,
        //   cjs: true,
        //   esm: true,
        //   window: false,
        // },
      },
    ],
    'jsdoc/require-throws-description': [
      'error',
    ],
    'jsdoc/require-throws-type': [
      'error',
    ],
    'jsdoc/require-yields': [
      'error',
      {
        exemptedBy: [
          'inheritdoc',
        ],
        forceRequireYields: false,
        contexts: [
          'FunctionDeclaration',
          'FunctionExpression',
        ],
        withGeneratorTag: true,
        next: false,
        forceRequireNext: false,
        nextWithGeneratorTag: false,
      },
    ],
    'jsdoc/require-yields-check': [
      'error',
      {
        checkGeneratorsOnly: false,

        /*
         * NOTE: The schema accepts it, but the rule never reads it,
         * so there is no default.
         */
        // contexts: undefined,
        next: false,
      },
    ],
    'jsdoc/require-yields-description': [
      'error',
    ],
    'jsdoc/require-yields-type': [
      'error',
    ],
    'jsdoc/sort-tags': [
      'error',
      {
        alphabetizeExtras: false,
        linesBetween: 1,
        reportIntraTagGroupSpacing: true,
        reportTagGroupSpacing: true,
        tagExceptions: {},

        /*
         * NOTE: See https://github.com/gajus/eslint-plugin-jsdoc/blob/main/src/defaultTagOrder.js
         */
        tagSequence: [
          {
            tags: [
              /* Brief descriptions */
              'summary',
              'typeSummary',

              /* Module/file-level */
              'module',
              'exports',
              'file',
              'fileoverview',
              'overview',
              'import',

              /* Identifying (name, type) */
              'typedef',
              'interface',
              'record',
              'template',
              'name',
              'kind',
              'type',
              'alias',
              'external',
              'host',
              'callback',
              'func',
              'function',
              'method',
              'class',
              'constructor',

              /* Relationships */
              'modifies',
              'mixes',
              'mixin',
              'mixinClass',
              'mixinFunction',
              'namespace',
              'borrows',
              'constructs',
              'lends',
              'implements',
              'requires',

              /* Long descriptions */
              'desc',
              'description',
              'classdesc',
              'tutorial',
              'copyright',
              'license',

              /* Simple annotations */

              /* TypeScript */
              'internal',
              'overload',

              'const',
              'constant',
              'final',
              'global',
              'readonly',
              'abstract',
              'virtual',
              'var',
              'member',
              'memberof',
              'memberof!',
              'inner',
              'instance',
              'inheritdoc',
              'inheritDoc',
              'override',
              'hideconstructor',

              /* Core function/object info */
              'param',
              'arg',
              'argument',
              'prop',
              'property',
              'return',
              'returns',

              /* Important behavior details */
              'async',
              'generator',
              'default',
              'defaultvalue',
              'enum',
              'augments',
              'extends',
              'throws',
              'exception',
              'yield',
              'yields',
              'event',
              'fires',
              'emits',
              'listens',
              'this',

              /* TypeScript */
              'satisfies',

              /* Access */
              'static',
              'private',
              'protected',
              'public',
              'access',
              'package',

              '-other',

              /* Supplementary descriptions */
              'see',
              'example',

              /* METADATA */

              /* Other Closure (undocumented) metadata */
              'closurePrimitive',
              'customElement',
              'expose',
              'hidden',
              'idGenerator',
              'meaning',
              'ngInject',
              'owner',
              'wizaction',

              /* Other Closure (documented) metadata */
              'define',
              'dict',
              'export',
              'externs',
              'implicitCast',
              'noalias',
              'nocollapse',
              'nocompile',
              'noinline',
              'nosideeffects',
              'polymer',
              'polymerBehavior',
              'preserve',
              'struct',
              'suppress',
              'unrestricted',

              /* @homer0/prettier-plugin-jsdoc metadata */
              'category',

              /* Non-Closure metadata */
              'ignore',
              'author',
              'version',
              'variation',
              'since',
              'deprecated',
              'todo',
            ],
          },
        ],
      },
    ],
    'jsdoc/tag-lines': [
      'error',
      'never',
      {
        count: 1,
        maxBlockLines: null,
        startLines: 0,
        // startLinesWithNoTags: null,
        /*
         * NOTE: The default is null, but the schema accepts a number only.
         * Therefore, we cannot give the default explicitly here.
         */
        endLines: 0,
        applyToEndTag: true,
        tags: {},
      },
    ],

    /*
     * NOTE: Off by default, because the rule needs an option to be chosen.
     * With escapeHTML: and escapeMarkdown: both false, ESLint reports every JSDoc block.
     * Turn it on with one of them set to true.
     */
    'jsdoc/text-escaping': [
      'off', // 'error'

      /*
       * NOTE: Must include either `escapeHTML` or `escapeMarkdown` (or both).
       */
      {
        escapeHTML: false,
        escapeMarkdown: false,
      },
    ],
    'jsdoc/ts-ban-ts-comment': [
      'error',
      {
        minimumDescriptionLength: 3,
        'ts-check': false,

        /*
         * NOTE: `descriptionFormat` has no default. It belongs to the object form,
         * which would replace `false` and check the description against it.
         */
        // 'ts-check': {
        //   descriptionFormat: undefined,
        // },
        'ts-expect-error': 'allow-with-description',

        /*
         * NOTE: `descriptionFormat` has no default. It belongs to the object form,
         * which would replace `'allow-with-description'` and check the description against it.
         */
        // 'ts-expect-error': {
        //   descriptionFormat: undefined,
        // },
        'ts-ignore': true,

        /*
         * NOTE: `descriptionFormat` has no default. It belongs to the object form,
         * which would replace `true` and check the description against it.
         */
        // 'ts-ignore': {
        //   descriptionFormat: undefined,
        // },
        'ts-nocheck': true,

        /*
         * NOTE: `descriptionFormat` has no default. It belongs to the object form,
         * which would replace `true` and check the description against it.
         */
        // 'ts-nocheck': {
        //   descriptionFormat: undefined,
        // },
      },
    ],
    'jsdoc/ts-method-signature-style': [
      'error',
      'property',
      {
        enableFixer: true,
      },
    ],
    'jsdoc/ts-no-empty-object-type': [
      'error',
    ],
    'jsdoc/ts-no-unnecessary-template-expression': [
      'error',
      {
        enableFixer: true,
      },
    ],
    'jsdoc/ts-prefer-function-type': [
      'error',
      {
        enableFixer: true,
      },
    ],
    'jsdoc/type-formatting': [
      'error',
      {
        arrayBrackets: 'square',
        arrowFunctionPostReturnMarkerSpacing: ' ',
        arrowFunctionPreReturnMarkerSpacing: ' ',
        enableFixer: true,
        functionOrClassParameterSpacing: ' ',
        functionOrClassPostGenericSpacing: '',
        functionOrClassPostReturnMarkerSpacing: ' ',
        functionOrClassPreReturnMarkerSpacing: '',
        functionOrClassTypeParameterSpacing: ' ',
        genericAndTupleElementSpacing: ' ',
        genericDot: false,
        ignoreMultilineTuples: false,
        keyValuePostColonSpacing: ' ',
        keyValuePostKeySpacing: '',
        keyValuePostOptionalSpacing: '',
        keyValuePostVariadicSpacing: '',
        methodQuotes: 'double',
        objectFieldIndent: '',
        objectFieldQuote: null,
        objectFieldSeparator: 'comma',
        objectFieldSeparatorOptionalLinebreak: true,
        objectFieldSeparatorTrailingPunctuation: false,
        objectTypeBracketSpacing: '',
        parameterDefaultValueSpacing: ' ',
        postMethodNameSpacing: '',
        postNewSpacing: ' ',
        separatorForSingleObjectField: false,
        stringQuotes: 'double',
        trailingPunctuationMultilineOnly: false,
        typeBracketSpacing: '',
        unionSpacing: ' ',
      },
    ],
    'jsdoc/valid-types': [
      'error',
      {
        allowEmptyNamepaths: false,
      },
    ],
  },
}
