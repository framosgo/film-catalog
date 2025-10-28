import { useNavigate } from 'react-router'
import { Carousel } from '../../../../components/Carousel'
import type { CategoryMovie, Film } from '../../../../types'
import { ROUTES } from '../../../../constants'
import { useGetFilmsByCategory } from '../../hooks'

type FilmCarouselProps = {
  title: string
  category: CategoryMovie
  preloadedFilms?: Film[]
}

export const FilmCarousel = ({
  title,
  category,
  preloadedFilms,
}: FilmCarouselProps) => {
  const navigate = useNavigate()

  const { films } = useGetFilmsByCategory(category, !!preloadedFilms)

  return (
    <Carousel
      title={title}
      items={preloadedFilms ?? films}
      onClickItem={(id: number) =>
        navigate({
          pathname: ROUTES.filmByCategoryAndId
            .replace(':category', category)
            .replace(':id', id.toString()),
        })
      }
    />
  )
}
