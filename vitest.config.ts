import { defineConfig, mergeConfig } from 'vitest/config'
import viteConfig from './vite.config'

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: 'jsdom',
      setupFiles: './src/utils/setupTests.ts',
      globals: true,
      snapshotFormat: {
        escapeString: false,
        printBasicPrototype: false,
      },
    },
  })
)
