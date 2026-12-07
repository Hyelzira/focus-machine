import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // Import the plugin

export default defineConfig({
<<<<<<< HEAD
  base:'./',
=======
>>>>>>> f421ddc292063d39dda9c634ff76b784d4970df2
  plugins: [
    react(),
    tailwindcss(), // Add it to the plugins array
  ],
})