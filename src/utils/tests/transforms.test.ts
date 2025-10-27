import { transformMoviesToMinimizedFilms } from '../transforms'
import type { Movie, Film } from '../../types'

describe('transformMoviesToMinimizedFilms', () => {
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

    expect(transformMoviesToMinimizedFilms(movies)).toEqual(expected)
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

    expect(transformMoviesToMinimizedFilms(movies)).toEqual(expected)
  })

  it('returns an empty array when input is empty', () => {
    expect(transformMoviesToMinimizedFilms([])).toEqual([])
  })
})
