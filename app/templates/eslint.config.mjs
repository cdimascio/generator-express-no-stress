import prettier from 'eslint-plugin-prettier';
import globals from 'globals';
import js from '@eslint/js';
<% if (ts) { %>
import tseslint from 'typescript-eslint';
<% } %>
<% if (linter === 'airbnb') { %>
import importPlugin from 'eslint-plugin-import-x';
<% } %>

export default [
  { ignores: ['dist/**'] },
  js.configs.recommended,
  <% if (ts) { %>
  ...tseslint.configs.recommended,
  <% } %>
  { files: ["public/**/*.js"], languageOptions: { globals: globals.browser } },
  {
    languageOptions: { globals: globals.node },
    plugins: {
      prettier,
      <% if (linter === 'airbnb') { %>
      'import-x': importPlugin,
      <% } %>
    },
    rules: {
      <% if (linter === 'airbnb') { %>
      'no-var': 'error',
      'prefer-const': 'error',
      eqeqeq: 'error',
      curly: 'error',
      <% if (!ts) { %>
      'import-x/no-unresolved': 'error',
      <% } %>
      'import-x/order': ['error', { groups: ['builtin', 'external', 'internal'] }],
      <% } %>
      'prettier/prettier': ['error', { singleQuote: true, trailingComma: 'es5' }],
    },
  },
];
