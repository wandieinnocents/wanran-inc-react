import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // three.js is ~540 kB but loads lazily, only for the homepage 3D scene
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          // Match on the package path only: the project folder name itself contains "react".
          const pkg = id.split('node_modules/')[1]
          if (!pkg) return
          if (pkg.startsWith('three/')) return 'three'
          if (/^(framer-motion|motion-dom|motion-utils)\//.test(pkg)) return 'motion'
          if (/^(react-router|react-router-dom)\//.test(pkg)) return 'router'
          if (/^(react|react-dom|scheduler)\//.test(pkg)) return 'react'
        },
      },
    },
  },
})
