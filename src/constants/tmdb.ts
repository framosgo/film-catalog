import type { CategoryMovie } from '../types'

export const TMDB_MOVIE_ENDPOINTS: Record<CategoryMovie | 'details', string> = {
  popular: '/movie/popular',
  top_rated: '/movie/top_rated',
  upcoming: '/movie/upcoming',
  details: '/movie/:id',
}

export const TMDB_MOVIE_DETAILS_ENDPOINT = '/movie/:id'
