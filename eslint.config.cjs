const js = require('@eslint/js');
const globals = require('globals');
const prettier = require('eslint-config-prettier');

module.exports = [
    {
        ignores: [
            '**/node_modules/**',
            '**/reports/**',
            '**/report/**',
            '**/html-report/**',
            '**/html-reports/**',
            '**/playwright-report/**',
            '**/test-results/**',
            '**/allure-results/**',
            '**/allure-report/**',
            '**/screenshots/**',
            '**/videos/**',
            '**/coverage/**',
            '**/dist/**',
            '**/mochawesome-report/**',
        ],
    },
    js.configs.recommended,
    {
        files: ['**/*.{js,mjs,cjs}'],
        languageOptions: {
            ecmaVersion: 'latest',
            globals: {
                ...globals.node,
            },
        },
        rules: {
            'no-unused-vars': 'error',
            'no-undef': 'error',
            'no-console': 'warn',
            eqeqeq: 'error',
            'prefer-const': 'error',
            'no-var': 'error',
        },
    },
    //cypress
    {
        files: ['core/**/*.js', 'business/**/*.js', 'tests/specs/**/*.js', 'cypress/**/*.js'],
        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.mocha,
                cy: 'readonly',
                Cypress: 'readonly',
                expect: 'readonly',
                assert: 'readonly',
            },
        },
    },
    //cyp.conf
    {
        files: ['tests/cypress.config.js'],
        languageOptions: {
            sourceType: 'commonjs',
        },
    },
    //WBDIO
    {
        files: ['wdio/**/*.js'],
        languageOptions: {
            globals: {
                ...globals.mocha,
                browser: 'readonly',
                driver: 'readonly',
                $: 'readonly',
                $$: 'readonly',
                expect: 'readonly',
            },
        },
    },
    prettier,
];
