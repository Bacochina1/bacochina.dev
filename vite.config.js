import { defineConfig } from 'vite'
import { checkPublic, checkModule } from './scripts/check-public.mjs'

import { availability } from './worker/library.js'

// Serve the same stateless demo route in development and local previews.
function libraryAPI(server) {
  server.middlewares.use('/api/library/', async (req, res) => {
    const result = availability(req.method, req.url.split('?')[0].slice(1))
    res.writeHead(result.status, Object.fromEntries(result.headers))
    res.end(await result.text())
  })
}

export default defineConfig({
  base: './',
  // SITE_URL is only used by the prerender script. No client environment
  // variables, server code or source maps belong in the public bundle.
  envPrefix: [],
  build: { assetsInlineLimit: 0, modulePreload: false, sourcemap: false },
  plugins: [
    { name: 'library-demo', configureServer: libraryAPI, configurePreviewServer: libraryAPI },{
    name: 'public-files-only',
    apply: 'build',
    enforce: 'pre',
    async configResolved({ build, publicDir }) {
      const outputs = [build.rolldownOptions?.output].flat()
      if (build.sourcemap || outputs.some((output) => output?.sourcemap))
        throw Error('Mapas de código-fonte não são permitidos na versão pública.')
      await checkPublic(publicDir)
    },
    transform(_code, id) {
      checkModule(id)
    },
  }],
})