import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.ts',
    // Enable UI mode
    ui: true,
    // Optional: Configure UI options
    // ui: {
    //   port: 51204,
    //   host: 'localhost'
    // },
    
    // Optional: Watch mode configuration
    watch: false,
    reporters: ['verbose'],
    
    // Optional: Coverage configuration
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      reportsDirectory: './coverage'
    }
  }
})