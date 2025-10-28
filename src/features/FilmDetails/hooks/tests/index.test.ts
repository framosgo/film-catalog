import { renderHook, waitFor } from '@testing-library/react'
import { useGetFilmDetailsById } from '..'
import { getMovieById } from '../../api'
import { transformMovieToFilmDetails } from '../../../../utils/transforms'
import type { FilmDetails, Movie } from '../../../../types'

vi.mock('../../api', () => ({
  getMovieById: vi.fn(),
}))

vi.mock('../../../../utils/transforms', () => ({
  transformMovieToFilmDetails: vi.fn(),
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

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should fetch and set film details when no preloaded data is provided', async () => {
    vi.mocked(getMovieById).mockResolvedValue(mockMovieData)
    vi.mocked(transformMovieToFilmDetails).mockReturnValue(mockFilmDetails)

    const { result } = renderHook(() => useGetFilmDetailsById(mockId, false))

    expect(result.current.filmDetails).toBeNull()

    await waitFor(() => {
      expect(result.current.filmDetails).toEqual(mockFilmDetails)
    })

    expect(getMovieById).toHaveBeenCalledWith(mockId)
    expect(transformMovieToFilmDetails).toHaveBeenCalledWith(mockMovieData)
  })

  it('should not fetch if hasPreloadedData is true', async () => {
    const { result } = renderHook(() => useGetFilmDetailsById(mockId, true))

    expect(result.current.filmDetails).toBeNull()
    expect(getMovieById).not.toHaveBeenCalled()
    expect(transformMovieToFilmDetails).not.toHaveBeenCalled()
  })

  it('should handle API errors gracefully', async () => {
    vi.mocked(getMovieById).mockResolvedValue(undefined)

    const { result } = renderHook(() => useGetFilmDetailsById(mockId, false))

    await waitFor(() => {
      expect(result.current.filmDetails).toBeNull()
    })

    expect(getMovieById).toHaveBeenCalledWith(mockId)
  })
})
