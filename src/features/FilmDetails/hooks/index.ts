import { useEffect, useState } from 'react'
import type { FilmDetails } from '../../../types'
import { getMovieById } from '../api'
import { transformMovieToFilmDetails } from '../../../utils/transforms'

export const useGetFilmDetailsById = (
  id: string,
  hasPreloadedData: boolean
) => {
  const [filmDetails, setFilmDetails] = useState<FilmDetails | null>(null)

  useEffect(() => {
    if (!hasPreloadedData) {
      const getFilms = async () => {
        const data = await getMovieById(id)
        setFilmDetails(transformMovieToFilmDetails(data))
      }

      getFilms()
    }
  }, [id, hasPreloadedData])

  return { filmDetails }
}
