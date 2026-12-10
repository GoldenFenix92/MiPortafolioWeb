import js from '@eslint/js';
import pluginAstro from 'eslint-plugin-astro';
import tsParser from '@typescript-eslint/parser';
import prettier from 'eslint-config-prettier';

/**
 * Configuración plana (flat config) de ESLint 10.
 * Reglas base del proyecto Mi Portafolio Web.
 */
export default [
  {
    ignores: ['dist/**', 'node_modules/**', '.astro/**', 'public/**', '.opencode/**'],
  },
  js.configs.recommended,
  ...pluginAstro.configs['flat/recommended'],
  {
    files: ['**/*.astro'],
    languageOptions: {
      parserOptions: {
        parser: tsParser,
      },
    },
  },
  {
    files: ['**/*.ts'],
    languageOptions: {
      parser: tsParser,
    },
  },
  prettier,
  {
    rules: {
      'no-console': 'warn',
      'no-var': 'error',
      'prefer-const': 'error',
    },
  },
];
