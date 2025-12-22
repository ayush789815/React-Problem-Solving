import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
<<<<<<< HEAD

=======
>>>>>>> 1d818e357c7c0ee0741e80aeee42d17053eb2b01
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
<<<<<<< HEAD
  plugins: [    tailwindcss(),react()],
=======
  plugins: [react(),    tailwindcss(),
],
>>>>>>> 1d818e357c7c0ee0741e80aeee42d17053eb2b01
})
