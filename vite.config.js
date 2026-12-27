import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { cmsDemoBridgePlugin } from './viteDemoPlugin.mjs';

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), cmsDemoBridgePlugin()],
  envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
  resolve: {
    alias: {
      '@cms': path.resolve(__dirname, 'testimonial-hall/src/cms'),
      '@th-lib': path.resolve(__dirname, 'testimonial-hall/src/lib'),
    },
  },
  server: {
    fs: {
      allow: ['.'],
    },
    watch: {
      ignored: ['**/dist/**', '**/dist-embed/**', '**/node_modules/**'],
    },
  },
  build: isSsrBuild
    ? undefined
    : {
        rollupOptions: {
          output: {
            manualChunks: {
              react: ['react', 'react-dom'],
              supabase: ['@supabase/supabase-js'],
            },
          },
        },
      },
}));
