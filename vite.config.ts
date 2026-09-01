import vue from '@vitejs/plugin-vue';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [vue()],
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {
        ignored: ['**/*.zip', '**/.aistudio/**'],
      },
    },
  };
});
