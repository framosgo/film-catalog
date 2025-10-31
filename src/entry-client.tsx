import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { Router } from './router'
import './styles/base.scss'
import { AppProvider, type AppContextType } from './contexts/AppContext'
import { GameProvider } from './contexts/GameContext'

const ssrData: AppContextType = window.__SSR_DATA__ || {}

hydrateRoot(
  document.getElementById('root') as HTMLElement,
  <StrictMode>
    <AppProvider value={ssrData}>
      <GameProvider>
        <BrowserRouter>
          <Router />
        </BrowserRouter>
      </GameProvider>
    </AppProvider>
  </StrictMode>
)
