import { useRef } from 'react'
import './index.scss'

type CarouselProps = {
  title: string
  onClickItem: (id: string) => void
}

export const Carousel = ({ title, onClickItem }: CarouselProps) => {
  const scrollRef = useRef<HTMLDivElement>(null)

  const items = Array.from({ length: 15 }, (_, i) => (
    <div
      key={i}
      className="carousel__item"
      onClick={() => onClickItem(i.toString())}
      style={{
        backgroundColor: '#ccc',
      }}
    >
      Item {i + 1}
    </div>
  ))

  const scroll = (direction: 'left' | 'right') => {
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

  return (
    <div className="carousel">
      <h3>{title}</h3>
      <div className="carousel__wrapper">
        <button
          className="carousel__arrow carousel__arrow--left"
          aria-label="Scroll left"
          onClick={() => scroll('left')}
        />

        <div className="carousel__content" ref={scrollRef}>
          {items}
        </div>

        <button
          className="carousel__arrow carousel__arrow--right"
          aria-label="Scroll right"
          onClick={() => scroll('right')}
        />
      </div>
    </div>
  )
}
