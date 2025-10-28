import { useEffect } from 'react'
import type { CategoryMovie } from '../../../types'
import { getMoviesByCategory } from '../api'
import { transformMoviesToFilms } from '../../../utils/transforms'
import { useAppContext } from '../../../contexts/AppContext'

export const useGetFilmsByCategory = (category: CategoryMovie) => {
  const { setCategoryFilms, ...appContextAPI } = useAppContext()

  const hasFilmStored = !!appContextAPI[category]

  useEffect(() => {
    if (!hasFilmStored) {
      const requestFilms = async () => {
        const movies = await getMoviesByCategory(category)
        setCategoryFilms(category, transformMoviesToFilms(movies))
      }

      requestFilms()
    }
  }, [category, hasFilmStored, setCategoryFilms])

  return { films: appContextAPI[category] ?? [] }
}
