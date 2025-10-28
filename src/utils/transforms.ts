import type { Movie, Film, FilmDetails } from '../types'

const transformMovieToFilm = (movie: Movie): Film => ({
  id: movie.id,
  title: movie.title,
  imageUrl: movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : undefined,
})

export const transformMoviesToFilms = (movies: Movie[]): Film[] =>
  movies.map<Film>(transformMovieToFilm)

export const transformMovieToFilmDetails = (
  movie?: Movie
): FilmDetails | undefined => {
  if (!movie) return undefined

  return {
    ...transformMovieToFilm(movie),
    overview: movie.overview,
  }
}
