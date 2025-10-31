import { Players } from '../../features/Players'
import './styles.scss'

export const HomePage = () => {
  return (
    <div className="home">
      <h1>Halloween</h1>
      <p>Explore a wide range of films and their details.</p>
      <Players />
    </div>
  )
}
