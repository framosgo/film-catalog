import { BackHomeLink } from '../../components/BackHomeLink'
import { FilmDetails } from '../../features/FilmDetails'

export const FilmDetailsPage = () => {
  return (
    <div className="film-details">
      <BackHomeLink />
      <h2>Welcome to the Film Details Page</h2>
      <FilmDetails />
    </div>
  )
}
