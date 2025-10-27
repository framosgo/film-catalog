import type { CategoryMovie } from '../types'

export const TMDB_MOVIE_ENDPOINTS: Record<CategoryMovie, string> = {
  popular: '/movie/popular',
  top_rated: '/movie/top_rated',
  upcoming: '/movie/upcoming',
}
