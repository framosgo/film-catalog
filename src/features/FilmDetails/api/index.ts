import type { Movie } from '../../../types'
import { tmdbFetch } from '../../../utils/requests'
import { TMDB_MOVIE_ENDPOINTS } from '../../../constants'

export const getMovieById = async (id: string): Promise<Movie | undefined> => {
  try {
    const data = await tmdbFetch<Movie>(
      TMDB_MOVIE_ENDPOINTS.details.replace(':id', id)
    )
    return data
  } catch (error) {
    console.error(`Error fetching movies by ID: ${id}`, error)
    return undefined
  }
}
