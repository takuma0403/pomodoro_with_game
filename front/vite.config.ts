import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [react()],
  resolve: {
    alias: {
      'react-dotgame': '/vendor/react-dotgame/src/index.ts',
    },
    // サブモジュール側にnode_modulesがあっても、Reactを二重に読み込まない
    dedupe: ['react', 'react-dom'],
  },
})
