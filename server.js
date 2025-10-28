import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import express from 'express'
import dotenv from 'dotenv'
dotenv.config()

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const isProduction = process.env.NODE_ENV === 'production'
const base = process.env.VITE_BASE || '/'
const port = process.env.PORT || 5173

function minimizeMovieData(movie) {
  return {
    id: movie.id,
    title: movie.title,
    overview: movie.overview,
    imageUrl: movie.poster_path
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : undefined,
  }
}

async function tmdbFetch(endpoint) {
  const response = await fetch(
    `https://api.themoviedb.org/3${endpoint}?language=en-US`,
    {
      method: 'GET',
      headers: {
        accept: 'application/json',
        Authorization: `Bearer ${process.env.VITE_TMDB_READ_ACCESS_TOKEN}`,
      },
    }
  )
  const { results } = await response.json()
  return results
}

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
      server: { middlewareMode: true, hmr: { port: port + 1 } },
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

      let serverData = {}
      if (url === base) {
        const [popularFilms, topRatedFilms, upcomingFilms] = await Promise.all([
          tmdbFetch('/movie/popular'),
          tmdbFetch('/movie/top_rated'),
          tmdbFetch('/movie/upcoming'),
        ]).then((results) =>
          results.map((response) => response.map(minimizeMovieData))
        )
        serverData = {
          popularFilms,
          topRatedFilms,
          upcomingFilms,
        }
      } else if (url.startsWith(`${base}films/`)) {
        const [, filmId] = url.replace(`${base}films/`, '').split('/')
        const response = await fetch(
          `https://api.themoviedb.org/3/movie/${filmId}?language=en-US`,
          {
            method: 'GET',
            headers: {
              accept: 'application/json',
              Authorization: `Bearer ${process.env.VITE_TMDB_READ_ACCESS_TOKEN}`,
            },
          }
        )
        const data = await response.json()
        serverData = { filmDetails: minimizeMovieData(data) }
      }

      const appHtml = await render({ url, serverData })

      const serializedData = JSON.stringify(serverData || {}).replace(
        /</g,
        '\\u003c'
      )

      const html = template
        .replace(`<!--ssr-outlet-->`, () => appHtml)
        .replace(
          '</body>',
          `<script>window.__SSR_DATA__ = ${serializedData}</script></body>`
        )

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
