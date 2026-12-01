import {fileURLToPath} from 'node:url';
import {defineConfig} from 'vite';
import {reactRouter} from '@react-router/dev/vite';

export default defineConfig({
  plugins: [reactRouter()],
  build: {assetsInlineLimit: 0},
  resolve: {
    alias: {
      '~': fileURLToPath(new URL('./app', import.meta.url)),
    },
  },
});
