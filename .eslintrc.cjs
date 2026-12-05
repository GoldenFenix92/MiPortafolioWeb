module.exports = {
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
    // Custom rules can be added here
    'no-console': 'warn',
    'no-var': 'error',
    'prefer-const': 'error',
  },
};