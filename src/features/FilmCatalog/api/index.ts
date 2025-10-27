import type { CategoryMovie, Movie, Paged } from '../../../types'
import { tmdbFetch } from '../../../utils/requests'
import { TMDB_ENDPOINTS } from '../../../constants/endpoints'

export const getMoviesByCategory = async (category: CategoryMovie) => {
  try {
    const { results } = await tmdbFetch<Paged<Movie>>(TMDB_ENDPOINTS[category])
    return results
  } catch (error) {
    console.error(`Error fetching movies from ${category}`, error)
    return []
  }
}
