export type Game = {
  currentScene: string
}

export type Curse = 'LOSS_RIGHT_HAND' | 'LOSS_LEFT_HAND'

export type PlayerType = {
  id: string
  hasCostume: boolean
  sanity: number
  coins: number
  curses: string[]
  avatar: string
}
