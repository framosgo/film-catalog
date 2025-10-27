import { FilmCarousel } from './components/FilmCarousel'
import { useAppContext } from '../../contexts/AppContext'

export const FilmCatalog = () => {
  const { popularFilms, topRatedFilms, upcomingFilms } = useAppContext()

  return (
    <section className="film-catalog">
      <h2>Film Catalog Component</h2>
      <FilmCarousel
        title="Popular Movies"
        category="popular"
        preloadedFilms={popularFilms}
      />
      <FilmCarousel
        title="Top Rated Movies"
        category="top_rated"
        preloadedFilms={topRatedFilms}
      />
      <FilmCarousel
        title="Upcoming Movies"
        category="upcoming"
        preloadedFilms={upcomingFilms}
      />
    </section>
  )
}
