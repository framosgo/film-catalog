import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { Router } from './router'
import { AppProvider, type AppContextType } from './contexts/AppContext'

type RenderProps = {
  url: string
}

type RenderOptions = {
  serverData?: AppContextType
}

export function render({ url }: RenderProps, options?: RenderOptions) {
  return renderToString(
    <StrictMode>
      <AppProvider value={{ ...options?.serverData }}>
        <StaticRouter location={url}>
          <Router />
        </StaticRouter>
      </AppProvider>
    </StrictMode>
  )
}
