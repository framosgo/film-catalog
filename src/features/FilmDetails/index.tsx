import { useParams } from 'react-router'
import { useGetFilmDetailsById } from './hooks'
import { useAppContext } from '../../contexts/AppContext'
import './styles.scss'

export const FilmDetails = () => {
  const params = useParams()
  const { filmDetails: ssrFilmDetails } = useAppContext()

  const hasPreloadedData =
    !!ssrFilmDetails && ssrFilmDetails.id.toString() === params.id
  const { filmDetails } = useGetFilmDetailsById(
    params.id || '',
    hasPreloadedData
  )

  const filmData = hasPreloadedData ? ssrFilmDetails : filmDetails

  const content = filmData ? (
    <>
      <img
        className="film-details__image"
        src={filmData.imageUrl}
        alt={filmData.title}
      />
      <div className="film-details__info">
        <h2 className="film-details__title">{filmData.title}</h2>
        <p className="film-details__overview">{filmData.overview}</p>
        <button className="film-details__button" onClick={() => {}}>
          Add to wishlist
        </button>
      </div>
    </>
  ) : (
    <h1>No data</h1>
  )
  if (!filmData) return null

  return (
    <section className={`film-details film-details--${params.category}`}>
      {content}
    </section>
  )
}
