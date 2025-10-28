import { FilmCarousel } from '../../features/FilmCarousel'
import { FilmWishlist } from '../../features/FilmWishlist'

export const HomePage = () => {
  return (
    <>
      <h2>Film Catalog</h2>
      <p>Explore a wide range of films and their details.</p>

      <section>
        <FilmCarousel title="Popular Movies" category="popular" />
        <FilmCarousel title="Top Rated Movies" category="top_rated" />
        <FilmCarousel title="Upcoming Movies" category="upcoming" />
      </section>
      <FilmWishlist />
    </>
  )
}
