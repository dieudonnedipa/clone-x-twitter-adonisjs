import { defineConfig } from 'vite'
import adonisjs from '@adonisjs/vite/client'

export default defineConfig({
  plugins: [
    adonisjs({
      entrypoints: ['resources/css/app.css', 'resources/js/app.js'],

      reload: ['resources/views/**/*.edge'],
    }),
  ],

  server: {
    allowedHosts: [
      'clone-x-with-adonis.onrender.com',
      'localhost',
    ],
  },

  build: {
    manifest: true,
    outDir: 'public/assets',
    rollupOptions: {
      input: ['resources/js/app.js', 'resources/css/app.css'],
    },
  },
})

