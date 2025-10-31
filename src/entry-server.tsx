import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { Router } from './router'
import { AppProvider, type AppContextType } from './contexts/AppContext'
import { GameProvider } from './contexts/GameContext'

type RenderData = {
  url: string
  serverData?: AppContextType
}

export function render({ url, serverData }: RenderData) {
  return renderToString(
    <StrictMode>
      <AppProvider value={{ ...serverData }}>
        <GameProvider>
          <StaticRouter location={url}>
            <Router />
          </StaticRouter>
        </GameProvider>
      </AppProvider>
    </StrictMode>
  )
}
