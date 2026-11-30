import { defineConfig } from '@trigen/oxlint'
import baseConfig from '@trigen/oxlint-config'
import moduleConfig from '@trigen/oxlint-config/module'
import reactConfig from '@trigen/oxlint-config/react'
import storybookConfig from '@trigen/oxlint-config/storybook'
import testConfig from '@trigen/oxlint-config/test'
import tsTypeCheckedConfig from '@trigen/oxlint-config/typescript-type-checked'

export default defineConfig({
  ignorePatterns: [
    '**/dist/',
    '**/package/',
    '**/coverage/',
    '**/storybook-static/',
    '**/.astro/',
    'website/public/sandboxes/'
  ],
  options: {
    typeAware: true,
    typeCheck: true
  },
  env: {
    browser: true
  },
  extends: [
    baseConfig,
    moduleConfig,
    reactConfig,
    tsTypeCheckedConfig,
    testConfig,
    storybookConfig
  ],
  overrides: [
    {
      // Example data and demos: numbers are data, and the events demo logs to the console
      files: ['sandboxes/**', 'stories/**'],
      rules: {
        'eslint/no-magic-numbers': 'off',
        'eslint/no-console': 'off'
      }
    }
  ]
})
