import { Link } from 'react-router'
import { ROUTES } from '../../constants'

export const BackHomeLink = () => {
  return <Link to={ROUTES.home}>Back to Home</Link>
}
