import type { Movie, Film } from '../types'

export const transformMoviesToMinimizedFilms = (movies: Movie[]): Film[] => {
  return movies.map<Film>((movie) => ({
    id: movie.id,
    title: movie.title,
    imageUrl: movie.poster_path
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : undefined,
  }))
}
