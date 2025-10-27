import { AppContextType } from '../features/AppContext/types'

declare global {
  interface Window {
    __SSR_DATA__: AppContextType
  }
}
