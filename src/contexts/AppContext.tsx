import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { CategoryMovie, Film, FilmDetails } from '../types'

export type AppContextType = {
  [k in CategoryMovie]?: Film[]
} & {
  filmDetails?: FilmDetails
}

export type AppContextAPI = AppContextType & {
  setCategoryFilms: (category: CategoryMovie, films: Film[]) => void
  setFilmDetails: (film: FilmDetails) => void
}

// eslint-disable-next-line react-refresh/only-export-components
export const DEFAULT_APP_CONTEXT_API: AppContextAPI = {
  setFilmDetails: () => null,
  setCategoryFilms: () => null,
}
const AppContext = createContext<AppContextAPI | undefined>(
  DEFAULT_APP_CONTEXT_API
)

export const AppProvider = ({
  children,
  value = {},
}: {
  children: ReactNode
  value?: AppContextType
}) => {
  const [categoryFilms, setCategoryFilmsState] = useState<
    Record<CategoryMovie, Film[] | undefined>
  >({
    popular: value.popular,
    top_rated: value.top_rated,
    upcoming: value.upcoming,
  })
  const [filmDetails, setFilmDetails] = useState(value.filmDetails)

  const setCategoryFilms = useCallback(
    (category: CategoryMovie, films: Film[]) => {
      setCategoryFilmsState((prev) => ({ ...prev, [category]: films }))
    },
    []
  )

  const contextValue: AppContextAPI = useMemo(
    () => ({
      ...categoryFilms,
      filmDetails,
      setCategoryFilms,
      setFilmDetails,
    }),
    [categoryFilms, filmDetails, setCategoryFilms]
  )

  return (
    <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAppContext = (): AppContextAPI => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider')
  }
  return context
}
