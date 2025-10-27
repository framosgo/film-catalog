import { useRef } from 'react'
import './index.scss'

type CarouselItem = {
  id: number
  title: string
  imageUrl?: string
}

type CarouselProps = {
  title: string
  onClickItem: (id: number) => void
  items: CarouselItem[]
}

export const Carousel = ({ title, onClickItem, items = [] }: CarouselProps) => {
  const scrollRef = useRef<HTMLDivElement>(null)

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
          {items.map(({ id, title, imageUrl }) => (
            <img
              key={id}
              className="carousel__item"
              onClick={() => onClickItem(id)}
              src={imageUrl}
              style={{
                backgroundColor: '#ccc',
              }}
              alt={title}
            />
          ))}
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
