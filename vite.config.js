// import react from '@vitejs/plugin-react'
// import { defineConfig } from 'vite'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
// })

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],

  server: {
    proxy: {
      '/deezer': {
        target: 'https://api.deezer.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/deezer/, '')
      },
      '/lrclib': {
        target: 'https://lrclib.net',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/lrclib/, '')
      },
      '/metal-injection': {
        target: 'https://metalinjection.net',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/metal-injection/, '')
      },
      '/blabbermouth': {
        target: 'https://blabbermouth.net',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/blabbermouth/,'')
      }
    }
  }
})