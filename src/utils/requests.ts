export async function tmdbFetch<T>(endpoint: string): Promise<T> {
  const response = await fetch(
    `https://api.themoviedb.org/3${endpoint}?language=en-US`,
    {
      method: 'GET',
      headers: {
        accept: 'application/json',
        Authorization: `Bearer ${import.meta.env.VITE_TMDB_READ_ACCESS_TOKEN}`,
      },
    }
  )
  const data = await response.json()
  return data as T
}
