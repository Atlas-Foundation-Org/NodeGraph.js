import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'src/nodegraph.js'), 
      name: 'NodeGraph',
      fileName: (format) => `nodegraph.${format}.js`
    }
  }
});