import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import express from 'express'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const isProduction = process.env.NODE_ENV === 'production'
const base = process.env.VITE_BASE || '/'
const port = process.env.PORT || 5173

async function createServer() {
  const app = express()

  let vite
  if (isProduction) {
    const compression = (await import('compression')).default
    const sirv = (await import('sirv')).default
    app.use(compression())
    app.use(base, sirv('./dist/client', { extensions: [] }))
  } else {
    const { createServer: createViteServer } = await import('vite')
    vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
      base,
    })
    app.use(vite.middlewares)
  }

  app.use('*all', async (req, res, next) => {
    const url = req.originalUrl

    try {
      let template = isProduction
        ? fs.readFileSync('./dist/client/index.html', 'utf-8')
        : fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8')

      if (!isProduction) {
        template = await vite.transformIndexHtml(url, template)
      }

      const { render } = isProduction
        ? await import('./dist/server/entry-server.js')
        : await vite.ssrLoadModule('/src/entry-server.tsx')

      const appHtml = await render(url)

      const html = template.replace(`<!--ssr-outlet-->`, () => appHtml)

      res.status(200).set({ 'Content-Type': 'text/html' }).end(html)
    } catch (e) {
      if (!isProduction) {
        vite.ssrFixStacktrace(e)
      }
      console.error(e)
      next(e)
    }
  })

  app.listen(port, () => {
    console.log(`Server started at http://localhost:${port}`)
  })
}

createServer()
