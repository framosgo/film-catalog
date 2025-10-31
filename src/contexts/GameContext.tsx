import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react'
import type { PlayerType } from '../types/game'
import { PLAYER_LIST } from '../constants'
import { shuffleList } from '../utils/arrays'

type GameContextAPI = {
  players: PlayerType[]
  sortPlayers: () => void
  updateCoins: (id: string) => (value: number) => void
  updateSanity: (id: string) => (value: number) => void
}

const GameContext = createContext<GameContextAPI | null>(null)

export const GameProvider = ({ children }: PropsWithChildren) => {
  const [players, setPlayerList] = useState<PlayerType[]>(PLAYER_LIST || [])

  // TODO: player has costume logic here

  const sortPlayers = useCallback(() => {
    setPlayerList(shuffleList(players))
  }, [players])

  const updateSanity = useCallback(
    (id: string) => (value: number) => {
      setPlayerList(
        players.map((player) => {
          if (player.id !== id) return player
          const newSanity = Math.max(0, Math.min(100, player.sanity + value))

          return {
            ...player,
            sanity: newSanity,
          }
        })
      )
    },
    [players]
  )

  const updateCoins = useCallback(
    (id: string) => (value: number) => {
      setPlayerList(
        players.map((player) => {
          if (player.id !== id) return player
          const newCoins = Math.max(0, player.coins + value)

          return {
            ...player,
            coins: newCoins,
          }
        })
      )
    },
    [players]
  )

  const value = useMemo<GameContextAPI>(
    () => ({
      sortPlayers,
      updateSanity,
      updateCoins,
      players,
    }),
    [players, updateCoins, sortPlayers, updateSanity]
  )

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useGame = (): GameContextAPI => {
  const context = useContext(GameContext)
  if (!context) throw new Error('useGame must be used within GameProvider')
  return context
}
