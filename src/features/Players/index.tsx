import { useGame } from '../../contexts/GameContext'
import { splitList } from '../../utils/arrays'
import { Player } from '../../components/Player'
import './styles.scss'

export const Players = () => {
  const { players, sortPlayers, updateSanity, updateCoins } = useGame()

  const [teamA, teamB] = splitList(players)

  return (
    <div className="player-group">
      <button onClick={sortPlayers}>Sort</button>
      <div className="player-group__team-a">
        {teamA.map((p) => (
          <Player
            avatar={p.avatar}
            sanity={p.sanity}
            coins={p.coins}
            updateSanity={updateSanity(p.id)}
            updateCoins={updateCoins(p.id)}
          />
        ))}
      </div>
      <div className="player-group__team-b">
        {teamB.map((p) => (
          <Player
            avatar={p.avatar}
            sanity={p.sanity}
            coins={p.coins}
            updateSanity={updateSanity(p.id)}
            updateCoins={updateCoins(p.id)}
            rtl
          />
        ))}
      </div>
    </div>
  )
}
