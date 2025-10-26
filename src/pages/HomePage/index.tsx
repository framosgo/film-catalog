import { FilmCatalog } from '../../features/FilmCatalog'

export const HomePage = () => {
  return (
    <div className="home">
      <h2>Welcome to the Film Catalog Page</h2>
      <p>Explore a wide range of films and their details.</p>

      <FilmCatalog />
    </div>
  )
}
