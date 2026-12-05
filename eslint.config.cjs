const eslint = require('eslint');
const pluginAstro = require('eslint-plugin-astro');

const defineConfig = eslint.defineConfig;

module.exports = defineConfig({
  root: true,
  env: {
    browser: true,
    node: true,
    es2021: true,
  },
  extends: [
    'eslint:recommended',
    'plugin:@astrojs/eslint/recommended',
    'prettier',
  ],
  parserOptions: {
    ecmaVersion: 12,
    sourceType: 'module',
  },
  plugins: ['astro'],
  rules: {
    // Puedes añadir reglas personalizadas aquí
    'no-console': 'warn',
    'no-var': 'error',
    'prefer-const': 'error',
  },
});