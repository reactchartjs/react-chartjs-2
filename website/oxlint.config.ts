import { defineConfig } from '@trigen/oxlint'
import rootConfig from '../oxlint.config.ts'

export default defineConfig({
  extends: [rootConfig],
  env: {
    node: true
  },
  overrides: [
    {
      files: ['**/*.astro'],
      globals: {
        Astro: 'readonly'
      },
      rules: {
        // Astro bundles the client scripts of components as modules, even without imports
        'import/unambiguous': 'off',
        'eslint/no-implicit-globals': 'off'
      }
    },
    {
      // The design of the social images: colors and sizes are data
      files: ['src/pages/og/**'],
      rules: {
        'eslint/no-magic-numbers': 'off'
      }
    },
    {
      // Served as is: a classic service worker script, not a module
      files: ['public/**'],
      env: {
        serviceworker: true
      },
      rules: {
        'import/unambiguous': 'off'
      }
    }
  ]
})
