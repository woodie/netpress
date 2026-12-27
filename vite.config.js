import { defineConfig } from 'vite'

// Like lookup: one fixed-name file beside the hand-edited pages, so public/ is the whole site.
export default defineConfig({
  publicDir: false,
  build: {
    outDir: 'public',
    emptyOutDir: false,
    lib: {
      entry: 'src/main.ts',
      formats: ['iife'],
      name: 'Netpress',
      fileName: () => 'periodic.js'
    }
  }
})
