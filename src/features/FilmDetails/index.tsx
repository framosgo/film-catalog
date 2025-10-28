import { useParams } from 'react-router'
import { useGetFilmDetailsById } from './hooks'
import { useWishlist } from '../../contexts/WishListContext'
import './styles.scss'

export const FilmDetails = () => {
  const { id = '', category = 'popular' } = useParams()
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()
  const isWishlisted = isInWishlist(id)

  const { filmDetails } = useGetFilmDetailsById(id)

  const handleWishlistClick = () => {
    if (id) {
      if (isWishlisted) {
        removeFromWishlist(id)
      } else {
        addToWishlist(id)
      }
    }
  }

  if (!filmDetails) return null

  return (
    <section className={`film-details film-details--${category}`}>
      <img
        className="film-details__image"
        src={filmDetails.imageUrl}
        alt={filmDetails.title}
      />
      <div className="film-details__info">
        <h2 className="film-details__title">{filmDetails.title}</h2>
        <p className="film-details__overview">{filmDetails.overview}</p>
        <button className="film-details__button" onClick={handleWishlistClick}>
          {isWishlisted ? 'Remove from' : 'Add to'} wishlist
        </button>
      </div>
    </section>
  )
}
