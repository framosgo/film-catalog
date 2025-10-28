import { describe, it, expect, vi, beforeEach } from 'vitest'
import { getMoviesByCategory } from '..'
import { tmdbFetch } from '../../../../utils/requests'
import { TMDB_MOVIE_ENDPOINTS } from '../../../../constants'
import type { Movie } from '../../../../types'

vi.mock('../../../../utils/requests', () => ({
  tmdbFetch: vi.fn(),
}))

describe('getMoviesByCategory', () => {
  const mockCategory = 'popular' as const

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns results when tmdbFetch succeeds', async () => {
    const mockMovies: Movie[] = [
      { id: 1, title: 'Inception' } as Movie,
      { id: 2, title: 'Interstellar' } as Movie,
    ]

    vi.mocked(tmdbFetch).mockResolvedValueOnce({ results: mockMovies })

    const result = await getMoviesByCategory(mockCategory)

    expect(tmdbFetch).toHaveBeenCalledWith(TMDB_MOVIE_ENDPOINTS[mockCategory])
    expect(result).toEqual(mockMovies)
  })

  it('returns empty array and logs error when tmdbFetch fails', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

    vi.mocked(tmdbFetch).mockRejectedValueOnce(new Error('Network error'))

    const result = await getMoviesByCategory(mockCategory)

    expect(tmdbFetch).toHaveBeenCalledWith(TMDB_MOVIE_ENDPOINTS[mockCategory])
    expect(consoleSpy).toHaveBeenCalledWith(
      `Error fetching movies from ${mockCategory}`,
      expect.any(Error)
    )
    expect(result).toEqual([])

    consoleSpy.mockRestore()
  })
})
