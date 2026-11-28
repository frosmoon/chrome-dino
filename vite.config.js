import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default {
  resolve: {
    alias: {
      'chrome://resources/js/assert.js': path.resolve(__dirname, 'stub_assert.js'),
      'chrome://resources/js/load_time_data.js': path.resolve(__dirname, 'stub_load_time_data.js'),
    },
  },
  css: {
    postcss: {
      plugins: [], // Bypasses external postcss.config.js and all PostCSS plugins
    },
  },
};