import { defineConfig } from 'vite'
import path from "path"
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import { NodeGlobalsPolyfillPlugin } from '@esbuild-plugins/node-globals-polyfill'
// =======
import { visualizer } from 'rollup-plugin-visualizer'
import viteCompression from "vite-plugin-compression"


export default defineConfig({
  plugins: [
    vue(),
    viteCompression({
      algorithm: "brotliCompress",
      ext: ".br",
      threshold: 1024
    }),
    // visualizer({
    //   open: true,
    //   gzipSize: true,
    //   brotliSize: true,
    // }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      buffer: 'buffer',
      process: 'process/browser',
      events: 'events',
      stream: 'stream-browserify',
      crypto: 'crypto-browserify',
      html2canvas: path.resolve(__dirname, 'node_modules/html2canvas-pro'),
    },
  },
  server: {
    port: 8080,
    host: true
  },
  build: {
    target: 'modules',
    commonjsOptions: {
      transformMixedEsModules: true,
    },
    //minify: true,
    minify: 'terser',
    //minify: false,
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
    sourcemap: false, // false
    rollupOptions: {
      // output: {
      //   manualChunks(id) {
      //     if (id.includes('circomlibjs')) return 'zk'
      //     if (id.includes('snarkjs')) return 'zk'
      //     if (id.includes('@solana')) return 'solana'
      //   }
      // },
      treeshake: true,
      external: [
        '/node_modules/b4a',
        'react',
        'react-dom',
        'react/jsx-runtime',
      ],
    },
  },
  optimizeDeps: {
    include: ['utf8', 'b4a'],
    esbuildOptions: {
      define: {
        global: 'globalThis',
      },
      plugins: [
        NodeGlobalsPolyfillPlugin({
          buffer: true
        })
      ]
    },
    // define: {
    //   'process.env': {},
    // },
  },
})

