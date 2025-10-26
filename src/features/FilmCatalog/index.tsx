import { useNavigate } from 'react-router'
import { Carousel } from '../../components/Carousel'
import { ROUTES } from '../../constants'

export const FilmCatalog = () => {
  const navigate = useNavigate()

  const films = Array.from({ length: 3 }, (_, i) => (
    <Carousel
      key={i}
      title={`Carousel ${i + 1}`}
      onClickItem={(id: string) =>
        navigate({
          pathname: ROUTES.filmDetailsByID.replace(':id', id),
        })
      }
    />
  ))
  return (
    <section className="film-catalog">
      <h2>Film Catalog Component</h2>
      {films}
    </section>
  )
}
