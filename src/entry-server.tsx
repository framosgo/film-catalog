import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { Router } from './router'
import { AppProvider, type AppContextType } from './contexts/AppContext'

type RenderData = {
  url: string
  serverData?: AppContextType
}

export function render({ url, serverData }: RenderData) {
  return renderToString(
    <StrictMode>
      <AppProvider value={{ ...serverData }}>
        <StaticRouter location={url}>
          <Router />
        </StaticRouter>
      </AppProvider>
    </StrictMode>
  )
}
