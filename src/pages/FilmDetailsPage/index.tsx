import { BackHomeLink } from '../../components/BackHomeLink'
import { FilmDetails } from '../../features/FilmDetails'

export const FilmDetailsPage = () => {
  return (
    <>
      <BackHomeLink />
      <h2>Welcome to the Film Details Page</h2>
      <FilmDetails />
    </>
  )
}
