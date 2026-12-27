import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { cmsDemoBridgePlugin } from '../viteDemoPlugin.mjs';

export default defineConfig({
  plugins: [react(), cmsDemoBridgePlugin()],
  envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
  resolve: {
    alias: {
      '@cms': path.resolve(__dirname, 'src/cms'),
      '@th-lib': path.resolve(__dirname, 'src/lib'),
    },
  },
  server: {
    watch: {
      ignored: ['**/dist/**', '**/dist-embed/**', '**/node_modules/**'],
    },
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
          three: ['three'],
          supabase: ['@supabase/supabase-js'],
        },
      },
    },
  },
});
