import { useEffect } from 'react'
import { getMovieById } from '../api'
import { transformMovieToFilmDetails } from '../../../utils/transforms'
import { useAppContext } from '../../../contexts/AppContext'

export const useGetFilmDetailsById = (id: string) => {
  const { filmDetails, setFilmDetails } = useAppContext()

  const isNewFilmId = filmDetails?.id.toString() !== id

  useEffect(() => {
    if (!filmDetails || isNewFilmId) {
      const requestFilmDetails = async () => {
        const data = await getMovieById(id)
        if (data) {
          const filmDetailsData = transformMovieToFilmDetails(data)
          if (filmDetailsData) {
            setFilmDetails(filmDetailsData)
          }
        }
      }

      requestFilmDetails()
    }
  }, [id, filmDetails, setFilmDetails, isNewFilmId])

  return { filmDetails: isNewFilmId ? undefined : filmDetails }
}
