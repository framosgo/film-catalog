import { useEffect, useState } from 'react'
import type { CategoryMovie, Film } from '../../../types'
import { getMoviesByCategory } from '../api'
import { transformMoviesToMinimizedFilms } from '../../../utils/transforms'

export const useGetFilmsByCategory = (
  category: CategoryMovie,
  hasPreloadedData: boolean
) => {
  const [films, setFilms] = useState<Film[]>([])

  useEffect(() => {
    if (!hasPreloadedData) {
      const getFilms = async () => {
        const movies = await getMoviesByCategory(category)
        setFilms(transformMoviesToMinimizedFilms(movies))
      }

      getFilms()
    }
  }, [category, hasPreloadedData])

  return { films }
}
