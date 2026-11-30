import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Builds the React contact form into one file, ../js/contact-form.js,
// which index.html loads with a <script type="module"> tag.
// The file name has no hash, so index.html never needs to change.
// The styles live in ../styles.css with the rest of the site.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: '../js',
    emptyOutDir: true,
    rollupOptions: {
      input: 'src/main.jsx',
      output: { entryFileNames: 'contact-form.js' },
    },
  },
})
