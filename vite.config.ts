import { defineConfig } from 'vitest/config'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from "@tailwindcss/vite"
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss()
  ],
  server: {
    watch: {
      //  db.json の変更を Vite に無視させます
      ignored: ['**/db.json'] 
    }
  },
  test:{
    environment: "jsdom",
    setupFiles: "./src/setupTests.ts",
  }
})
