import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig(
  {
    ignores: ['node_modules/**', '.next/**', 'coverage/**'],
  },
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
    ],
    rules: {
      eqeqeq: 'error',
      '@typescript-eslint/no-unused-vars': 'error',
      'no-console': 'warn',
      complexity: ['error', 10],
      'max-depth': ['error', 3],
    },
  },
);