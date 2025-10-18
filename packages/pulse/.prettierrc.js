// packages/api/.prettierrc.js
const baseConfig = require('../../prettier.config.js');

/** @type {import("prettier").Config} */
module.exports = {
    ...baseConfig,
    printWidth: 80,
    tabWidth: 2,
    useTabs: false,
    semi: true,
    singleQuote: false,
    quoteProps: 'as-needed',
    jsxSingleQuote: false,
    trailingComma: 'es5',
    bracketSpacing: true,
    jsxBracketSameLine: false,
    arrowParens: 'always',
    endOfLine: 'lf',
};
