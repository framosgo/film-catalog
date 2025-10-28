import type { CarouselItem } from '../../types/carousel'
import { useScrollCarousel } from './hooks/useScrollCarousel'
import './styles.scss'

type CarouselProps = {
  title: string
  onClickItem?: (id: number) => void
  items: CarouselItem[]
}

export const Carousel = ({ title, onClickItem, items = [] }: CarouselProps) => {
  const { scrollRef, scroll } = useScrollCarousel()

  return (
    <div className="carousel">
      <h3>{title}</h3>
      <div className="carousel__wrapper">
        <button
          data-testid="carousel__arrow--left"
          className="carousel__arrow carousel__arrow--left"
          aria-label="Scroll left"
          onClick={() => scroll('left')}
        />

        <div className="carousel__content" ref={scrollRef}>
          {items.map(({ id, title, imageUrl }) => (
            <img
              key={id}
              className="carousel__item"
              onClick={() => onClickItem?.(id)}
              src={imageUrl}
              alt={title}
            />
          ))}
        </div>

        <button
          data-testid="carousel__arrow--right"
          className="carousel__arrow carousel__arrow--right"
          aria-label="Scroll right"
          onClick={() => scroll('right')}
        />
      </div>
    </div>
  )
}
