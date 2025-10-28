import { Carousel } from '../../components/Carousel'
import { useWishListItems } from './hooks'

export const FilmWishlist = () => {
  const { items } = useWishListItems()

  if (!items.length) return null

  return (
    <section className="film-catalog">
      <Carousel title="Wishlist" items={items} />
    </section>
  )
}
