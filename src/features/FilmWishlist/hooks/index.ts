import { useAppContext } from '../../../contexts/AppContext'
import { useWishlist } from '../../../contexts/WishListContext'
import type { CarouselItem } from '../../../types'

export const useWishListItems = () => {
  const { wishlistIds } = useWishlist()
  const { popular = [], top_rated = [], upcoming = [] } = useAppContext()

  const items: CarouselItem[] = [...wishlistIds]
    .map((id) =>
      [...popular, ...top_rated, ...upcoming].find(
        (film) => film.id.toString() === id
      )
    )
    .filter((film): film is NonNullable<typeof film> => !!film)
    .map((film) => ({
      id: film.id,
      title: film.title,
      imageUrl: film.imageUrl,
    }))

  return { items }
}
