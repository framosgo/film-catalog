import { useParams } from 'react-router'

export const FilmDetails = () => {
  const params = useParams()

  return <section>Film Details By ID: {params.id}</section>
}
