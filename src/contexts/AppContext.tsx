import React, { createContext, useContext, useMemo } from 'react'
import type { Film, FilmDetails } from '../types'

export type AppContextType = {
  popularFilms?: Film[]
  topRatedFilms?: Film[]
  upcomingFilms?: Film[]
  filmDetails?: FilmDetails
}

const AppContext = createContext<AppContextType>({})

export const AppProvider = ({
  children,
  value,
}: {
  children: React.ReactNode
  value: AppContextType
}) => {
  const data = useMemo(() => value, [value])

  return <AppContext.Provider value={data}>{children}</AppContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAppContext = () => useContext(AppContext)
