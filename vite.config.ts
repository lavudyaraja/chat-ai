import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';  // <-- add this

export default defineConfig({
  plugins: [react()],

  resolve: {           // <-- add this block
    alias: {
      '@': path.resolve(__dirname, 'src'),  // '@' will point to 'src'
    },
  },

  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
