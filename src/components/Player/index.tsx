import { COINS_RATE, SANITY_RATE } from '../../constants'
import './styles.scss'

type PlayerProps = {
  avatar: string
  sanity: number
  coins: number
  updateSanity: (value: number) => void
  updateCoins: (value: number) => void
  rtl?: boolean
}

export const Player = ({
  avatar,
  sanity,
  coins,
  rtl,
  updateSanity,
  updateCoins,
}: PlayerProps) => {
  return (
    <div
      className="player"
      style={{ flexDirection: rtl ? 'row-reverse' : 'row' }}
    >
      <div
        className="player__avatar"
        style={{ filter: sanity === 0 ? 'grayscale(100%)' : 'none' }}
      >
        <div className="player__avatar__controls">
          <div className="player__avatar__controls__gain">
            <div
              className="player__avatar__controls__gain__coins"
              onClick={() => updateCoins(COINS_RATE)}
            />
            <div
              className="player__avatar__controls__gain__sanity"
              onClick={() => updateSanity(SANITY_RATE)}
            />
          </div>

          <div className="player__avatar__controls__loss">
            <div
              className="player__avatar__controls__loss__coins"
              onClick={() => updateCoins(COINS_RATE * -1)}
            />
            <div
              className="player__avatar__controls__loss__sanity"
              onClick={() => updateSanity(SANITY_RATE * -1)}
            />
          </div>
        </div>
        <img className="player__avatar__image" src={`/avatar/${avatar}.png`} />
      </div>
      <div className="player__points">
        <div className="player__coins">{coins.toString()}</div>
        <div className="player__progressBar">
          <div
            className="player__progressBar__content"
            style={{ width: `${sanity}%` }}
          ></div>
        </div>
      </div>
    </div>
  )
}
