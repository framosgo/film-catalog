export const shuffleList = <T>(array: T[]): T[] => {
  return array
    .map((item) => ({ item, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ item }) => item)
}

export const splitList = <T>(array: T[]): T[][] => {
  return [
    [...array.slice(0, array.length / 2)],
    [...array.slice(array.length / 2, array.length)],
  ]
}
