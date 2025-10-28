import { renderHook, waitFor } from '@testing-library/react'
import { useGetFilmDetailsById } from '..'
import { getMovieById } from '../../api'
import { transformMovieToFilmDetails } from '../../../../utils/transforms'
import { useAppContext } from '../../../../contexts/AppContext'
import type { FilmDetails, Movie } from '../../../../types'

vi.mock('../../api', () => ({
  getMovieById: vi.fn(),
}))

vi.mock('../../../../utils/transforms', () => ({
  transformMovieToFilmDetails: vi.fn(),
}))

vi.mock('../../../../contexts/AppContext', () => ({
  useAppContext: vi.fn(),
}))

describe('useGetFilmDetailsById', () => {
  const mockId = '123'
  const mockMovieData = { id: 123, title: 'Fight Club' } as Movie
  const mockFilmDetails: FilmDetails = {
    id: 123,
    title: 'Fight Club',
    overview: 'Some overview',
    imageUrl: '/poster.jpg',
  }

  const mockSetFilmDetails = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should fetch and set film details when there is no filmDetails or the ID is new', async () => {
    vi.mocked(useAppContext).mockReturnValue({
      setCategoryFilms: vi.fn(),
      filmDetails: undefined,
      setFilmDetails: mockSetFilmDetails,
    })

    vi.mocked(getMovieById).mockResolvedValue(mockMovieData)
    vi.mocked(transformMovieToFilmDetails).mockReturnValue(mockFilmDetails)

    const { result } = renderHook(() => useGetFilmDetailsById(mockId))

    expect(result.current.filmDetails).toBeUndefined()

    await waitFor(() => {
      expect(mockSetFilmDetails).toHaveBeenCalledWith(mockFilmDetails)
    })

    expect(getMovieById).toHaveBeenCalledWith(mockId)
    expect(transformMovieToFilmDetails).toHaveBeenCalledWith(mockMovieData)
  })

  it('should not fetch when filmDetails already matches the given ID', async () => {
    vi.mocked(useAppContext).mockReturnValue({
      setCategoryFilms: vi.fn(),
      filmDetails: mockFilmDetails,
      setFilmDetails: mockSetFilmDetails,
    })

    const { result } = renderHook(() => useGetFilmDetailsById('123'))

    expect(result.current.filmDetails).toEqual(mockFilmDetails)
    expect(getMovieById).not.toHaveBeenCalled()
    expect(mockSetFilmDetails).not.toHaveBeenCalled()
  })

  it('should fetch if filmDetails exists but has a different ID', async () => {
    vi.mocked(useAppContext).mockReturnValue({
      setCategoryFilms: vi.fn(),
      filmDetails: { ...mockFilmDetails, id: 999 },
      setFilmDetails: mockSetFilmDetails,
    })

    vi.mocked(getMovieById).mockResolvedValue(mockMovieData)
    vi.mocked(transformMovieToFilmDetails).mockReturnValue(mockFilmDetails)

    const { result } = renderHook(() => useGetFilmDetailsById('123'))

    expect(result.current.filmDetails).toBeUndefined()

    await waitFor(() => {
      expect(mockSetFilmDetails).toHaveBeenCalledWith(mockFilmDetails)
    })
  })

  it('should handle missing API data gracefully', async () => {
    vi.mocked(useAppContext).mockReturnValue({
      setCategoryFilms: vi.fn(),
      filmDetails: undefined,
      setFilmDetails: mockSetFilmDetails,
    })

    vi.mocked(getMovieById).mockResolvedValue(undefined)

    renderHook(() => useGetFilmDetailsById(mockId))

    await waitFor(() => {
      expect(mockSetFilmDetails).not.toHaveBeenCalled()
    })
  })
})
