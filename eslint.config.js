import astro from 'eslint-plugin-astro'
import prettierRecommended from 'eslint-plugin-prettier/recommended'
import tseslint from 'typescript-eslint'

export default [
  {
    ignores: [
      'dist/',
      '.astro/',
      '.vercel/',
      'imagegen/',
      'playwright-report/',
      'test-results/'
    ]
  },
  {
    files: ['**/*.ts'],
    languageOptions: { parser: tseslint.parser }
  },
  ...astro.configs.recommended,
  ...astro.configs['jsx-a11y-strict'],
  prettierRecommended
]
