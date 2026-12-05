import { defineConfig } from 'vite'

export default defineConfig({
  // ... your other configurations (such as plugins)
  server: {
    allowedHosts: ['certainty-populate-grafting.ngrok-free.dev']
  },
  preview: {
    allowedHosts: ['certainty-populate-grafting.ngrok-free.dev']
  }
})