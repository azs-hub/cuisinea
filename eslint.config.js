import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting'

export default defineConfigWithVueTs(
  { name: 'app/ignores', ignores: ['**/dist/**', '**/coverage/**'] },
  { name: 'app/files-to-lint', files: ['**/*.{ts,mts,tsx,vue,js,mjs,cjs}'] },
  js.configs.recommended,
  pluginVue.configs['flat/essential'],
  vueTsConfigs.recommended,
  {
    // shadcn-vue components keep their single-word names (Button, Input...)
    name: 'app/ui-components',
    files: ['src/components/ui/**/*.vue'],
    rules: { 'vue/multi-word-component-names': 'off' },
  },
  {
    name: 'app/node-config-files',
    files: ['**/*.cjs'],
    languageOptions: { globals: { module: 'writable', require: 'readonly' } },
    rules: { '@typescript-eslint/no-require-imports': 'off' },
  },
  {
    // Rules added by the typescript-eslint recommended set that the ESLint 8 config did not enforce:
    // kept visible as warnings so this migration does not change what fails the lint.
    name: 'app/legacy-severity',
    rules: {
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-wrapper-object-types': 'warn',
      '@typescript-eslint/no-unsafe-function-type': 'warn',
      '@typescript-eslint/no-unused-vars': 'warn',
      'vue/block-lang': 'warn',
    },
  },
  skipFormatting
)
