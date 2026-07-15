import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const banner = `// ==UserScript==
// @name         Aileen Novel Reader Enhancer
// @namespace    https://github.com/T5ive/
// @version      1.1.0
// @description  Reader settings for aileen-novel.online
// @author       T5ive
// @match        https://aileen-novel.online/novel/*
// @grant        none
// @updateURL    https://raw.githubusercontent.com/T5ive/aileen-novel-reader-enhancer/master/aileen-novel-reader-enhancer.user.js
// @downloadURL  https://raw.githubusercontent.com/T5ive/aileen-novel-reader-enhancer/master/aileen-novel-reader-enhancer.user.js
// ==/UserScript==
`

export default defineConfig({
  define: {
    'process.env.NODE_ENV': '"production"',
  },
  build: {
    lib: {
      entry: 'src/main.tsx',
      name: 'AileenNovelReaderEnhancer',
      formats: ['iife'],
      fileName: () => 'aileen-novel-reader-enhancer.user.js',
    },
    rollupOptions: {
      output: { banner },
    },
  },
  plugins: [
    react(),
    {
      name: 'prepend-userscript-banner',
      writeBundle() {
        const file = resolve('dist/aileen-novel-reader-enhancer.user.js')
        const code = readFileSync(file, 'utf8')
        if (!code.startsWith('// ==UserScript==')) {
          writeFileSync(file, `${banner}\n${code}`)
        }
      },
    },
  ],
})
