export type CategoryMovie = 'popular' | 'top_rated' | 'upcoming'

export type Film = {
  id: number
  title: string
  imageUrl?: string
}

export type FilmDetails = Film & {
  overview: string
}

export type Movie = {
  id: number
  overview: string
  poster_path: string | null
  title: string
}
