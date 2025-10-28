import { useNavigate } from 'react-router'
import { Carousel } from '../../components/Carousel'
import type { CategoryMovie } from '../../types'
import { ROUTES } from '../../constants'
import { useGetFilmsByCategory } from './hooks'

type FilmCarouselProps = {
  title: string
  category: CategoryMovie
}

export const FilmCarousel = ({ title, category }: FilmCarouselProps) => {
  const navigate = useNavigate()

  const { films } = useGetFilmsByCategory(category)

  return (
    <Carousel
      title={title}
      items={films}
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
