import { useRef } from 'react'

type ScrollDirection = 'left' | 'right'

export const useScrollCarousel = () => {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: ScrollDirection) => {
    const el = scrollRef.current
    if (!el) return

    const { scrollLeft, clientWidth, scrollWidth } = el
    const scrollAmount = direction === 'left' ? -clientWidth : clientWidth

    if (direction === 'right') {
      // From the end to the beginning
      if (scrollLeft + clientWidth >= scrollWidth - 5) {
        el.scrollTo({ left: 0, behavior: 'smooth' })
      } else {
        el.scrollBy({ left: scrollAmount, behavior: 'smooth' })
      }
    } else {
      // From the beginning to the end
      if (scrollLeft <= 5) {
        el.scrollTo({ left: scrollWidth, behavior: 'smooth' })
      } else {
        el.scrollBy({ left: scrollAmount, behavior: 'smooth' })
      }
    }
  }

  return { scrollRef, scroll }
}
