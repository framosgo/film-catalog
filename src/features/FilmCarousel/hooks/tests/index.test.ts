import { renderHook, waitFor } from '@testing-library/react'
import { useGetFilmsByCategory } from '..'
import { getMoviesByCategory } from '../../api'
import { transformMoviesToFilms } from '../../../../utils/transforms'
import { useAppContext } from '../../../../contexts/AppContext'
import type { CategoryMovie, Film, Movie } from '../../../../types'

vi.mock('../../api', () => ({
  getMoviesByCategory: vi.fn(),
}))

vi.mock('../../../../utils/transforms', () => ({
  transformMoviesToFilms: vi.fn(),
}))

vi.mock('../../../../contexts/AppContext', () => ({
  useAppContext: vi.fn(),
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
  const mockSetCategoryFilms = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should return stored films if category is already in context', () => {
    vi.mocked(useAppContext).mockReturnValue({
      setFilmDetails: vi.fn(),
      popular: mockTransformedFilms,
      setCategoryFilms: mockSetCategoryFilms,
    })

    const { result } = renderHook(() => useGetFilmsByCategory(mockCategory))

    expect(result.current.films).toEqual(mockTransformedFilms)
    expect(getMoviesByCategory).not.toHaveBeenCalled()
    expect(mockSetCategoryFilms).not.toHaveBeenCalled()
  })

  it('should fetch and store films if category is not in context', async () => {
    vi.mocked(useAppContext).mockReturnValue({
      setFilmDetails: vi.fn(),
      setCategoryFilms: mockSetCategoryFilms,
    })
    vi.mocked(getMoviesByCategory).mockResolvedValue(mockMovies)
    vi.mocked(transformMoviesToFilms).mockReturnValue(mockTransformedFilms)

    const { result } = renderHook(() => useGetFilmsByCategory(mockCategory))

    expect(result.current.films).toEqual([])

    await waitFor(() => {
      expect(mockSetCategoryFilms).toHaveBeenCalledWith(
        mockCategory,
        mockTransformedFilms
      )
    })
  })

  it('should handle API errors gracefully', async () => {
    vi.mocked(useAppContext).mockReturnValue({
      setFilmDetails: vi.fn(),
      setCategoryFilms: mockSetCategoryFilms,
    })
    vi.mocked(getMoviesByCategory).mockResolvedValue([])
    vi.mocked(transformMoviesToFilms).mockReturnValue([])

    const { result } = renderHook(() => useGetFilmsByCategory(mockCategory))

    expect(result.current.films).toEqual([])

    await waitFor(() => {
      expect(mockSetCategoryFilms).not.toHaveBeenCalled()
    })
  })
})
