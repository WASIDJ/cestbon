import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    {
      name: 'cestbon-slidev-history-base',
      enforce: 'pre',
      transform(code, id) {
        if (!id.includes('@slidev/client/logic/slides.ts')) {
          return
        }

        return code.replace(
          'return `${import.meta.env.BASE_URL}${path}`',
          'return path',
        )
      },
    },
  ],
  build: {
    emptyOutDir: true,
    rollupOptions: {
      onLog(level, log, handler) {
        const message = typeof log === 'string' ? log : log.message

        if (
          level === 'warn' &&
          typeof log !== 'string' &&
          log.code === 'INVALID_ANNOTATION' &&
          message.includes('node_modules/@vueuse/core/dist/index.js')
        ) {
          return
        }

        handler(level, log)
      },
    },
  },
})
