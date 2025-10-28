import {
  transformMoviesToFilms,
  transformMovieToFilmDetails,
} from '../transforms'
import type { Movie, Film, FilmDetails } from '../../types'

describe('transforms', () => {
  describe('transformMoviesToFilms', () => {
    it('transforms movies correctly when poster_path exists', () => {
      const movies: Movie[] = [
        { id: 1, title: 'Inception', poster_path: '/inception.jpg' } as Movie,
        {
          id: 2,
          title: 'Interstellar',
          poster_path: '/interstellar.jpg',
        } as Movie,
      ]

      const expected: Film[] = [
        {
          id: 1,
          title: 'Inception',
          imageUrl: 'https://image.tmdb.org/t/p/w500/inception.jpg',
        },
        {
          id: 2,
          title: 'Interstellar',
          imageUrl: 'https://image.tmdb.org/t/p/w500/interstellar.jpg',
        },
      ]

      expect(transformMoviesToFilms(movies)).toEqual(expected)
    })

    it('sets imageUrl as undefined when poster_path is missing', () => {
      const movies: Movie[] = [
        { id: 3, title: 'Dunkirk', poster_path: null } as Movie,
        { id: 4, title: 'Tenet' } as Movie,
      ]

      const expected: Film[] = [
        { id: 3, title: 'Dunkirk', imageUrl: undefined },
        { id: 4, title: 'Tenet', imageUrl: undefined },
      ]

      expect(transformMoviesToFilms(movies)).toEqual(expected)
    })

    it('returns an empty array when input is empty', () => {
      expect(transformMoviesToFilms([])).toEqual([])
    })
  })

  describe('transformMovieToFilmDetails', () => {
    it('transforms a movie correctly including overview', () => {
      const movie: Movie = {
        id: 5,
        title: 'Fight Club',
        poster_path: '/fightclub.jpg',
        overview: 'An insomniac meets a soap salesman.',
      }

      const expected: FilmDetails = {
        id: 5,
        title: 'Fight Club',
        imageUrl: 'https://image.tmdb.org/t/p/w500/fightclub.jpg',
        overview: 'An insomniac meets a soap salesman.',
      }

      expect(transformMovieToFilmDetails(movie)).toEqual(expected)
    })

    it('returns undefined if no movie is provided', () => {
      expect(transformMovieToFilmDetails()).toBeUndefined()
    })

    it('sets imageUrl as undefined if poster_path is missing', () => {
      const movie: Movie = {
        id: 6,
        title: 'Memento',
        poster_path: null,
        overview: 'A man with short-term memory loss.',
      }

      const expected: FilmDetails = {
        id: 6,
        title: 'Memento',
        imageUrl: undefined,
        overview: 'A man with short-term memory loss.',
      }

      expect(transformMovieToFilmDetails(movie)).toEqual(expected)
    })
  })
})
