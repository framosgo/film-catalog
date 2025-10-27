import { describe, it, expect, vi, beforeEach } from 'vitest'
import { tmdbFetch } from '../requests'

describe('tmdbFetch', () => {
  const mockToken = 'FAKE_TOKEN'
  const endpoint = '/movie/popular'
  const mockResponse = { results: [{ id: 1, title: 'Inception' }] }

  beforeEach(() => {
    vi.clearAllMocks()
    import.meta.env.VITE_TMDB_READ_ACCESS_TOKEN = mockToken
  })

  it('calls fetch with correct URL and headers and returns data', async () => {
    const fetchMock = vi.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve(mockResponse),
      } as Response)
    )

    globalThis.fetch = fetchMock

    const result = await tmdbFetch<typeof mockResponse>(endpoint)

    expect(fetchMock).toHaveBeenCalledWith(
      `https://api.themoviedb.org/3${endpoint}?language=en-US`,
      {
        method: 'GET',
        headers: {
          accept: 'application/json',
          Authorization: `Bearer ${mockToken}`,
        },
      }
    )

    expect(result).toEqual(mockResponse)
  })

  it('throws if fetch fails', async () => {
    const fetchMock = vi.fn(() => Promise.reject(new Error('Network error')))

    globalThis.fetch = fetchMock

    await expect(tmdbFetch(endpoint)).rejects.toThrow('Network error')
  })
})
