import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    setupFiles: ['./spec/setup.ts'],
    include: ['spec/**/*.spec.ts'],
    coverage: {
      include: ['src/**/*.ts'],
      thresholds: { 100: true }
    }
  }
})
