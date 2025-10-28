import { describe, it, expect, vi, beforeEach } from 'vitest'
import { getMovieById } from '..'
import { tmdbFetch } from '../../../../utils/requests'
import { TMDB_MOVIE_ENDPOINTS } from '../../../../constants'

vi.mock('../../../../utils/requests', () => ({
  tmdbFetch: vi.fn(),
}))

describe('getMovieById', () => {
  const mockId = '123'
  const mockData = { id: 123, title: 'Inception' }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('fetches movies by ID and returns results', async () => {
    vi.mocked(tmdbFetch).mockResolvedValue(mockData)

    const results = await getMovieById(mockId)

    expect(tmdbFetch).toHaveBeenCalledWith(
      TMDB_MOVIE_ENDPOINTS.details.replace(':id', mockId)
    )
    expect(results).toEqual(mockData)
  })

  it('returns empty array if tmdbFetch throws', async () => {
    const error = new Error('Network error')
    vi.mocked(tmdbFetch).mockRejectedValue(error)

    const results = await getMovieById(mockId)

    expect(tmdbFetch).toHaveBeenCalledWith(
      TMDB_MOVIE_ENDPOINTS.details.replace(':id', mockId)
    )
    expect(results).toEqual(undefined)
  })
})
