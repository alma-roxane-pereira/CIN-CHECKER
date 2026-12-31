import { defineConfig, loadEnv } from 'vite'
import { handleCompany } from './api/company.ts'

// Vercel serves /api/company in production. Run that same handler in local
// development and preview without injecting the secret into client code.
function installLookup(server) {
  const { mode, envDir } = server.config
  const { DATA_GOV_IN_API_KEY } = loadEnv(mode, envDir, 'DATA_GOV_IN_API_KEY')
  server.middlewares.use(async (req, res, next) => {
    if (req.url !== '/api/company') return next()
    try {
      const headers = new Headers()
      for (const name of ['content-type', 'content-length', 'sec-fetch-site']) {
        if (req.headers[name]) headers.set(name, req.headers[name])
      }
      const init = { method: req.method, headers }
      if (req.method === 'POST') {
        init.body = req
        init.duplex = 'half'
      }
      const request = new Request('http://localhost/api/company', init)
      const response = await handleCompany(request, DATA_GOV_IN_API_KEY)
      res.writeHead(response.status, Object.fromEntries(response.headers))
      res.end(await response.text())
    } catch {
      res.writeHead(500, { 'Cache-Control': 'no-store' }).end()
    }
  })
}

export default defineConfig({
  plugins: [{
    name: 'local-company-lookup',
    apply: 'serve',
    configureServer: installLookup,
    configurePreviewServer: installLookup,
  }],
})
