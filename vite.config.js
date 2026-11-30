import { defineConfig } from 'vite'
import { configDefaults } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'esnext',
    lib: {
      // CommonJS stays: it was dropped once and restored in v5.1
      formats: ['es', 'cjs'],
      entry: {
        index: './src/index.ts'
      }
    },
    rolldownOptions: {
      external: id => /^(react|chart\.js)(\/|$)/.test(id),
      output: {
        topLevelVar: false,
        // rolldown adds the directive only when the sources have it, and CommonJS of the package always ran strict
        strict: true
      }
    },
    sourcemap: true,
    minify: false,
    emptyOutDir: false
  },
  test: {
    environment: 'happy-dom',
    setupFiles: ['@testing-library/jest-dom/vitest', 'vitest-canvas-mock'],
    server: {
      deps: {
        inline: ['vitest-canvas-mock']
      }
    },
    exclude: [...configDefaults.exclude, './package'],
    coverage: {
      reporter: ['lcovonly', 'text'],
      include: ['src/**/*']
    },
    typecheck: {
      enabled: true,
      include: ['**/*.spec.tsx']
    }
  }
})
