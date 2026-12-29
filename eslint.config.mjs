import js from '@eslint/js';
import angular from 'angular-eslint';
import prettier from 'eslint-config-prettier';
import tseslint from 'typescript-eslint';
import architecture from './tools/eslint/module-boundaries.mjs';

export default tseslint.config(
  { ignores: ['dist', 'out-tsc', '.angular', 'node_modules'] },
  {
    files: ['**/*.ts'],
    extends: [js.configs.recommended, ...tseslint.configs.recommended, ...angular.configs.tsRecommended, prettier],
    plugins: { architecture },
    rules: {
      'no-undef': 'off',
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': 'error',
      '@angular-eslint/prefer-on-push-component-change-detection': 'error',
      '@angular-eslint/component-selector': ['error', { type: 'element', prefix: 'retro', style: 'kebab-case' }],
      'architecture/module-boundaries': 'error',
    },
  },
  {
    files: ['**/*.html'],
    extends: [...angular.configs.templateRecommended, ...angular.configs.templateAccessibility],
    rules: { '@angular-eslint/template/label-has-associated-control': 'off' },
  },
  {
    files: ['libs/retro-pages/shell/src/lib/modules/retro-layout/*.html'],
    rules: { '@angular-eslint/template/no-distracting-elements': 'off' },
  },
);
