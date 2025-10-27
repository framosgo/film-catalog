import { renderHook, waitFor } from '@testing-library/react'
import { useGetFilmsByCategory } from '..'
import { getMoviesByCategory } from '../../api'
import { transformMoviesToMinimizedFilms } from '../../../../utils/transforms'
import type { CategoryMovie, Film, Movie } from '../../../../types'

vi.mock('../../api', () => ({
  getMoviesByCategory: vi.fn(),
}))

vi.mock('../../../../utils/transforms', () => ({
  transformMoviesToMinimizedFilms: vi.fn(),
}))

describe('useGetFilmsByCategory', () => {
  const mockCategory: CategoryMovie = 'popular'
  const mockMovies = [
    { id: 1, title: 'Inception', poster_path: '/inception.jpg' },
    { id: 2, title: 'Interstellar', poster_path: '/interstellar.jpg' },
  ] as Movie[]
  const mockTransformedFilms: Film[] = [
    { id: 1, title: 'Inception', imageUrl: '/inception.jpg' },
    { id: 2, title: 'Interstellar', imageUrl: '/interstellar.jpg' },
  ]

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should not fetch movies if hasPreloadedData is true', async () => {
    const { result } = renderHook(() =>
      useGetFilmsByCategory(mockCategory, true)
    )

    expect(result.current.films).toEqual([])
    expect(getMoviesByCategory).not.toHaveBeenCalled()
  })

  it('should fetch and transform movies when hasPreloadedData is false', async () => {
    vi.mocked(getMoviesByCategory).mockResolvedValue(mockMovies)
    vi.mocked(transformMoviesToMinimizedFilms).mockReturnValue(
      mockTransformedFilms
    )

    const { result } = renderHook(() =>
      useGetFilmsByCategory(mockCategory, false)
    )

    await waitFor(() => {
      expect(result.current.films).toEqual(mockTransformedFilms)
    })

    expect(getMoviesByCategory).toHaveBeenCalledWith(mockCategory)
    expect(transformMoviesToMinimizedFilms).toHaveBeenCalledWith(mockMovies)
  })

  it('should handle API errors gracefully', async () => {
    vi.mocked(getMoviesByCategory).mockResolvedValue([])
    vi.mocked(transformMoviesToMinimizedFilms).mockReturnValue([])

    const { result } = renderHook(() =>
      useGetFilmsByCategory(mockCategory, false)
    )

    await waitFor(() => {
      expect(result.current.films).toEqual([])
    })
  })
})
